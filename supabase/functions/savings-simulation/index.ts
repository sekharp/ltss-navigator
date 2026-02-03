import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { 
  getCorsHeaders, 
  checkRateLimit, 
  getClientIP, 
  rateLimitResponse, 
  validationErrorResponse,
  SavingsSimulationSchema 
} from "../_shared/security.ts";

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);
  
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Rate limiting
  const clientIP = getClientIP(req);
  const rateCheck = checkRateLimit(clientIP);
  if (!rateCheck.allowed) {
    console.warn(`Rate limit exceeded for IP: ${clientIP}`);
    return rateLimitResponse(corsHeaders);
  }

  try {
    // Parse and validate input
    const rawBody = await req.json();
    const parseResult = SavingsSimulationSchema.safeParse(rawBody);
    
    if (!parseResult.success) {
      return validationErrorResponse(parseResult.error, corsHeaders);
    }
    
    const { income, assets, homeEquity, state, careSetting, yearsOfCare } = parseResult.data;
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const simulationData = `
SIMULATION INPUTS:
- Monthly Income: $${income}
- Total Assets: $${assets}
- Home Equity: $${homeEquity}
- State: ${state}
- Care Setting: ${careSetting}
- Projected Years of Care: ${yearsOfCare}
`;

    const systemPrompt = `You are an expert Medicaid long-term care financial analyst. Calculate a HIGHLY PERSONALIZED and INPUT-SENSITIVE savings comparison for THIS specific family.

CRITICAL: Your calculations MUST directly reflect the input values provided. Small changes in income, assets, or years should produce noticeably different results.

PERSONALIZATION REQUIREMENTS:
- Use EXACT monthly income ($${income}) for spend-down and cost-sharing calculations
- Use EXACT asset amount ($${assets}) - this directly affects spend-down period and savings
- Use EXACT home equity ($${homeEquity}) in protection calculations
- Account for ${state}-specific Medicaid asset limits and income caps
- Adjust care costs precisely for ${careSetting} setting in ${state}
- Project over EXACTLY ${yearsOfCare} years - this should significantly impact totals

STATE-SPECIFIC CARE COSTS (use ${state} rates):
${careSetting === 'nursing_facility' ? `- Nursing facility in ${state}: $8,000-$15,000/month (use actual state median)` : ''}
${careSetting === 'assisted_living' ? `- Assisted living in ${state}: $3,500-$7,000/month (use actual state median)` : ''}
${careSetting === 'home_care' ? `- Home care in ${state}: $4,000-$7,500/month (use actual state rates)` : ''}
- Family caregiver opportunity cost: $3,000-$6,000/month (lost wages)

CALCULATION LOGIC - MAKE THIS RESPONSIVE TO INPUTS:

1. WITHOUT PLANNING SCENARIO:
   Step 1: Calculate monthly care cost based on ${careSetting} in ${state}
   Step 2: Calculate months until asset depletion: 
           months = $${assets} / (monthly_care_cost - $${income})
           (family must spend down to ~$2,000 for Medicaid)
   Step 3: During spend-down period:
           - careCosts = monthly_care_cost × months_to_depletion
           - Family supplements care (quit/reduce work): 18-30 months average
           - lostWages = $4,000/month × months_of_family_caregiving
           - assetDepletion = $${assets} - $2,000 (must spend down almost everything)
   Step 4: After Medicaid kicks in (if ever), family still faces:
           - Ongoing coordination costs and stress
           - Possible estate recovery on home equity
   
   TOTAL WITHOUT = careCosts + lostWages + assetDepletion
   
2. WITH MEDICAID PLANNING SCENARIO:
   Step 1: Strategic planning period (3-6 months):
           - Brief initial spend-down period
           - careCosts = monthly_care_cost × 3-6 months
   Step 2: Medicaid covers professional care after qualification:
           - NO family members quitting jobs (lostWages = $0 or minimal)
           - NO extensive asset depletion through planning strategies
   Step 3: Asset protection through legal strategies:
           - If assets < $50k: protect 70-85%
           - If assets $50k-$150k: protect 55-70%
           - If assets > $150k: protect 40-60%
           - assetDepletion = $${assets} × (protection_percentage)
   Step 4: Home equity protection:
           - Prevent estate recovery
           - Preserve inheritance
   
   TOTAL WITH = brief_careCosts + minimal_assetDepletion + $0_lostWages
   
3. SAVINGS BREAKDOWN (must be mathematically consistent):
   - medicaidBenefit = (WITHOUT careCosts) - (WITH careCosts)
   - assetProtection = (WITHOUT assetDepletion) - (WITH assetDepletion)  
   - wageProtection = (WITHOUT lostWages) - (WITH lostWages)
   - totalSavings = medicaidBenefit + assetProtection + wageProtection

REALISTIC RANGES (scale with years of care × income × assets):
- For ${yearsOfCare} years, WITHOUT planning total should be: $${Math.round(yearsOfCare * 100000)}-${Math.round(yearsOfCare * 200000)}
- Lost wages WITHOUT should be significant: $${Math.round(yearsOfCare * 30000)}-${Math.round(yearsOfCare * 70000)}
- WITH planning should show 60-75% savings overall
- Higher assets = more asset protection savings
- More years = exponentially higher savings

Return ONLY valid JSON in this exact format:
{
  "withoutPlanning": {
    "careCosts": number,
    "lostWages": number,
    "assetDepletion": number,
    "total": number
  },
  "withPlanning": {
    "careCosts": number,
    "lostWages": number,
    "assetDepletion": number,
    "total": number
  },
  "totalSavings": number,
  "breakdown": {
    "medicaidBenefit": number,
    "assetProtection": number,
    "wageProtection": number
  }
}`;

    console.log(`Savings simulation for ${clientIP}: ${state}, ${careSetting}, ${yearsOfCare} years`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: simulationData }
        ],
        temperature: 0.3,
        max_tokens: 600
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    let simulationResult;

    try {
      // Extract JSON from the response
      const content = data.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        simulationResult = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No valid JSON found in response');
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      
      // IMPROVED fallback calculation - highly responsive to inputs
      const stateMultipliers: Record<string, number> = {
        'FL': 1.0, 'TX': 0.95, 'CA': 1.3, 'NY': 1.35, 'PA': 1.05,
        'OH': 0.92, 'MI': 0.95, 'IL': 1.08, 'GA': 0.93, 'NC': 0.94
      };
      
      const baseCosts: Record<string, number> = {
        'home_care': 5500,
        'assisted_living': 5500,
        'nursing_facility': 10000
      };
      
      const stateMultiplier = stateMultipliers[state] || 1.0;
      const monthlyCareCost = (baseCosts[careSetting as keyof typeof baseCosts] || 7000) * stateMultiplier;
      
      // Calculate months until asset depletion
      const monthlyOutOfPocket = Math.max(0, monthlyCareCost - income);
      const monthsUntilDepletion = monthlyOutOfPocket > 0 ? Math.floor(assets / monthlyOutOfPocket) : 60;
      const actualMonthsOfCare = Math.min(monthsUntilDepletion, yearsOfCare * 12);
      
      // WITHOUT PLANNING - responsive to actual inputs
      const totalCareCosts = monthlyCareCost * actualMonthsOfCare;
      const monthsOfFamilyCaregiving = Math.min(24, Math.floor(actualMonthsOfCare * 0.5)); // Family helps for portion of time
      const lostWages = 4500 * monthsOfFamilyCaregiving; // Responsive to duration
      const assetDepletion = Math.min(assets, assets * 0.95); // Spend down almost everything
      
      const withoutTotal = totalCareCosts + lostWages + assetDepletion;
      
      // WITH PLANNING - Medicaid kicks in faster, protects assets
      const planningPeriodMonths = 4; // Brief initial period
      const plannedCareCosts = monthlyCareCost * planningPeriodMonths;
      
      // Asset protection scales with amount - more assets = more $ saved, but lower %
      const assetProtectionRate = assets < 50000 ? 0.75 : 
                                   assets < 100000 ? 0.65 :
                                   assets < 200000 ? 0.55 : 0.45;
      const protectedAssets = assets * assetProtectionRate;
      const plannedAssetDepletion = assets - protectedAssets;
      
      // No lost wages with planning
      const plannedLostWages = 0;
      
      const withTotal = plannedCareCosts + plannedAssetDepletion + plannedLostWages;
      
      simulationResult = {
        withoutPlanning: {
          careCosts: Math.round(totalCareCosts),
          lostWages: Math.round(lostWages),
          assetDepletion: Math.round(assetDepletion),
          total: Math.round(withoutTotal)
        },
        withPlanning: {
          careCosts: Math.round(plannedCareCosts),
          lostWages: plannedLostWages,
          assetDepletion: Math.round(plannedAssetDepletion),
          total: Math.round(withTotal)
        },
        totalSavings: Math.round(withoutTotal - withTotal),
        breakdown: {
          medicaidBenefit: Math.round(totalCareCosts - plannedCareCosts),
          assetProtection: Math.round(protectedAssets),
          wageProtection: Math.round(lostWages)
        }
      };
    }

    return new Response(JSON.stringify(simulationResult), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error('Savings simulation error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
