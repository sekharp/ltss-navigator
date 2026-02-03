import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { MASTER_PROMPT, getStateName, buildFamilyContext } from "../_shared/master-prompt.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Disease baseline data for AI context
const diseaseBaselines: Record<string, { name: string; typicalMin: number; typicalMax: number; maxYears: number }> = {
  alzheimers: { name: "Alzheimer's Disease", typicalMin: 8, typicalMax: 12, maxYears: 20 },
  ftd_bvftd: { name: "Frontotemporal Dementia (bvFTD)", typicalMin: 6, typicalMax: 10, maxYears: 15 },
  ftd_ppa: { name: "Primary Progressive Aphasia", typicalMin: 6, typicalMax: 10, maxYears: 12 },
  psp: { name: "Progressive Supranuclear Palsy", typicalMin: 6, typicalMax: 9, maxYears: 10 },
  cbd: { name: "Corticobasal Degeneration", typicalMin: 6, typicalMax: 8, maxYears: 10 },
  lewy_body: { name: "Lewy Body Dementia", typicalMin: 5, typicalMax: 8, maxYears: 12 },
  parkinsons: { name: "Parkinson's Disease", typicalMin: 10, typicalMax: 20, maxYears: 30 },
  als: { name: "ALS", typicalMin: 2, typicalMax: 5, maxYears: 10 },
  vascular_dementia: { name: "Vascular Dementia", typicalMin: 5, typicalMax: 10, maxYears: 15 },
  stroke: { name: "Stroke Recovery", typicalMin: 2, typicalMax: 10, maxYears: 20 },
  copd: { name: "COPD", typicalMin: 5, typicalMax: 15, maxYears: 20 },
  kidney_disease: { name: "Kidney Disease", typicalMin: 5, typicalMax: 15, maxYears: 20 },
  heart_disease: { name: "Heart Disease", typicalMin: 5, typicalMax: 15, maxYears: 25 },
  frailty: { name: "Age-Related Frailty", typicalMin: 3, typicalMax: 8, maxYears: 15 },
  other: { name: "Other Condition", typicalMin: 5, typicalMax: 10, maxYears: 15 }
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { intakeData } = await req.json();
    
    if (!intakeData) {
      return new Response(
        JSON.stringify({ error: 'Missing intake data' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Care journey estimate request for:', {
      age: intakeData.age,
      conditions: intakeData.conditions_selected,
      yearsSinceSymptoms: intakeData.years_since_symptoms,
      yearsSinceDiagnosis: intakeData.years_since_diagnosis
    });

    // Build context for AI
    const age = intakeData.age || 75;
    const conditionsSelected = intakeData.conditions_selected || [];
    const validConditions = conditionsSelected.filter((c: string) => c !== 'none' && c !== 'not_sure');
    const primaryCondition = validConditions.length > 0 ? validConditions[0] : 'other';
    const yearsSinceSymptoms = intakeData.years_since_symptoms;
    const yearsSinceDiagnosis = intakeData.years_since_diagnosis;
    const needLevel = intakeData.need_level || 'medium';
    const cognitiveImpairment = intakeData.cognitive_impairment;
    
    // Get baseline for conditions
    const conditionBaselines = validConditions.map((c: string) => diseaseBaselines[c] || diseaseBaselines['other']);
    const primaryBaseline = diseaseBaselines[primaryCondition] || diseaseBaselines['other'];

    const systemPrompt = `${MASTER_PROMPT}

⭐ CARE JOURNEY DURATION ESTIMATION

You are estimating the likely duration of a care journey based on medical literature, actuarial data, and the specific factors provided.

CRITICAL FACTORS TO CONSIDER:
1. **Age at current time**: Older individuals generally have shorter remaining care journeys due to life expectancy
2. **Time since symptoms began**: Earlier in disease = longer remaining journey
3. **Time since diagnosis**: Provides context for disease progression
4. **Condition-specific patterns**: Each condition has different typical durations
5. **Multiple conditions**: Often accelerate progression due to combined impact
6. **Current care needs level**: Higher current needs may indicate later stage

MEDICAL LITERATURE GUIDELINES:
- Average US life expectancy at 65: ~19 years; at 80: ~9 years; at 90: ~4 years
- Dementia typically shortens life expectancy by 4-8 years from diagnosis
- Care journey includes time before and after formal diagnosis
- "Journey" means time from current point until end of life or care needs resolution

OUTPUT FORMAT (JSON only, no markdown):
{
  "estimatedMinYears": <number>,
  "estimatedMaxYears": <number>,
  "typicalYears": <number>,
  "confidenceNote": "<brief explanation of estimate basis>",
  "ageAdjustmentNote": "<how age affected the estimate>",
  "conditionNote": "<condition-specific factors considered>",
  "stageEstimate": "<early|middle|late|unknown>"
}

Be conservative but realistic. For very elderly patients (85+), cap estimates at remaining life expectancy. For younger patients with progressive conditions, use disease-typical ranges adjusted for time already in journey.`;

    const userPrompt = `Estimate the care journey duration for this person:

**Demographics:**
- Current Age: ${age} years old
- State: ${getStateName(intakeData.state || 'FL')}

**Conditions:**
${validConditions.length > 0 
  ? validConditions.map((c: string) => `- ${diseaseBaselines[c]?.name || c} (typical: ${diseaseBaselines[c]?.typicalMin || 5}-${diseaseBaselines[c]?.typicalMax || 10} years)`).join('\n')
  : '- General care needs (no specific diagnosis)'}

**Journey Progress:**
- Years since symptoms first noticed: ${yearsSinceSymptoms !== undefined ? yearsSinceSymptoms : 'Not specified'}
- Years since diagnosis: ${yearsSinceDiagnosis !== undefined ? yearsSinceDiagnosis : 'Not specified'}

**Current Care Status:**
- Care needs level: ${needLevel} (light/medium/heavy)
- Cognitive impairment: ${cognitiveImpairment ? 'Yes' : 'No/Not specified'}
- Current care setting preference: ${intakeData.setting || 'Not specified'}

**Baseline Ranges for Reference:**
${conditionBaselines.map((b: any) => `- ${b.name}: ${b.typicalMin}-${b.typicalMax} years typical, up to ${b.maxYears} maximum`).join('\n')}

Provide a personalized estimate considering all factors, especially the person's age. Return JSON only.`;

    console.log('Calling AI for journey estimate...');

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI API error:', response.status, errorText);
      
      // Fallback to rule-based estimation
      return new Response(
        JSON.stringify(calculateFallbackEstimate(intakeData, primaryBaseline)),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    console.log('AI response:', content);

    // Parse JSON from response
    let estimate;
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        estimate = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse AI response, using fallback:', parseError);
      estimate = calculateFallbackEstimate(intakeData, primaryBaseline);
    }

    // Validate and sanitize the estimate
    const sanitizedEstimate = {
      estimatedMinYears: Math.max(1, Math.min(30, estimate.estimatedMinYears || 3)),
      estimatedMaxYears: Math.max(2, Math.min(30, estimate.estimatedMaxYears || 10)),
      typicalYears: Math.max(1, Math.min(25, estimate.typicalYears || 5)),
      confidenceNote: estimate.confidenceNote || 'Based on condition patterns and current factors.',
      ageAdjustmentNote: estimate.ageAdjustmentNote || `Adjusted for age ${age}.`,
      conditionNote: estimate.conditionNote || `Based on ${primaryBaseline.name} patterns.`,
      stageEstimate: estimate.stageEstimate || 'unknown',
      isAIPowered: true,
      primaryCondition: primaryBaseline.name,
      inputAge: age
    };

    // Ensure min < max
    if (sanitizedEstimate.estimatedMinYears >= sanitizedEstimate.estimatedMaxYears) {
      sanitizedEstimate.estimatedMaxYears = sanitizedEstimate.estimatedMinYears + 2;
    }

    console.log('Returning estimate:', sanitizedEstimate);

    return new Response(
      JSON.stringify(sanitizedEstimate),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in care-journey-estimate:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        // Return fallback estimate even on error
        ...calculateFallbackEstimate({}, diseaseBaselines['other'])
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function calculateFallbackEstimate(intakeData: any, baseline: any) {
  const age = intakeData?.age || 75;
  const yearsSinceSymptoms = intakeData?.years_since_symptoms || 0;
  
  // Life expectancy adjustment
  let lifeExpectancyRemaining = 20;
  if (age >= 90) lifeExpectancyRemaining = 4;
  else if (age >= 85) lifeExpectancyRemaining = 6;
  else if (age >= 80) lifeExpectancyRemaining = 9;
  else if (age >= 75) lifeExpectancyRemaining = 12;
  else if (age >= 70) lifeExpectancyRemaining = 15;
  else if (age >= 65) lifeExpectancyRemaining = 19;
  
  // Cap disease duration at life expectancy
  const diseaseRemaining = Math.max(1, baseline.typicalMax - yearsSinceSymptoms);
  const estimatedMax = Math.min(diseaseRemaining, lifeExpectancyRemaining);
  const estimatedMin = Math.max(1, Math.min(baseline.typicalMin - yearsSinceSymptoms, estimatedMax - 1));
  const typical = Math.round((estimatedMin + estimatedMax) / 2);
  
  return {
    estimatedMinYears: estimatedMin,
    estimatedMaxYears: estimatedMax,
    typicalYears: typical,
    confidenceNote: 'Based on typical patterns for this condition and age group.',
    ageAdjustmentNote: `Life expectancy considerations for age ${age}.`,
    conditionNote: `Using baseline data for ${baseline.name}.`,
    stageEstimate: 'unknown',
    isAIPowered: false,
    primaryCondition: baseline.name,
    inputAge: age
  };
}
