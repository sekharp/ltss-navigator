import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, Heart, ExternalLink, Clock, Brain, DollarSign, Phone, Activity } from "lucide-react";
import { COMMON_DIAGNOSES } from "@/types/enhanced";

interface DiagnosisSummaryProps {
  conditions: string[];
}

// Enhanced disease data with 5-year care costs, helplines, and nonprofit resources
const diseaseData: Record<string, {
  title: string;
  duration: string;
  durationNote: string; // clarifies diagnosis to death vs first symptoms
  symptoms: string[];
  ltcSymptoms: string[]; // symptoms specifically requiring long-term care
  careNeeds: string[];
  fiveYearCost: string; // typical cost over final 5 years
  caregiverTips: string[];
  resources: { name: string; url: string; phone?: string; description?: string }[];
  calmingNote: string;
}> = {
  msa: {
    title: "Multiple System Atrophy (MSA)",
    duration: "Usually 6–10 years from first symptoms",
    durationNote: "MSA progresses faster than Parkinson's; most need significant care within 3–5 years of diagnosis.",
    symptoms: ["Blood pressure drops when standing", "Bladder problems early", "Stiff, slow movement", "Balance trouble", "Speech changes", "Swallowing difficulty"],
    ltcSymptoms: ["Falls requiring supervision", "Unable to walk safely", "Swallowing problems (aspiration risk)", "24-hour care needed in later stages"],
    careNeeds: ["Fall prevention critical", "Blood pressure management", "Swallowing therapy", "Mobility aids early", "Skilled nursing often needed"],
    fiveYearCost: "$350,000–$600,000 (home care transitions to facility care for most)",
    caregiverTips: ["This moves faster than Parkinson's—plan ahead", "PT and OT help maintain function longer", "A hospital bed and lift may be needed sooner than expected"],
    resources: [
      { name: "The MSA Coalition", url: "https://www.multiplesystematrophy.org", phone: "1-866-737-5999", description: "National support, education & research" },
      { name: "CurePSP (supports MSA too)", url: "https://www.curepsp.org", phone: "1-347-294-2873", description: "Care guides and family support" },
      { name: "Defeat MSA Alliance", url: "https://www.defeatmsa.org", description: "Patient community and resources" }
    ],
    calmingNote: "MSA is rare and often misdiagnosed at first. You're not alone—specialized support exists."
  },
  psp: {
    title: "Progressive Supranuclear Palsy (PSP)",
    duration: "Usually 5–9 years from first symptoms",
    durationNote: "Falls often occur years before diagnosis. Life expectancy is typically 6–10 years from symptom onset.",
    symptoms: ["Falls backward", "Trouble looking down", "Stiff posture", "Slurred speech", "Swallowing difficulty", "Personality changes"],
    ltcSymptoms: ["Repeated falls causing injury", "Unable to eat safely", "Needs total physical assistance", "Cognitive changes requiring supervision"],
    careNeeds: ["Wheelchair often needed", "Feeding tube may be considered", "Fall prevention critical", "Speech therapy helps early"],
    fiveYearCost: "$400,000–$700,000 (high fall risk often requires facility placement)",
    caregiverTips: ["Prism glasses may help with looking down", "Weighted walkers provide more stability than standard ones", "Thick liquids are safer for swallowing"],
    resources: [
      { name: "CurePSP", url: "https://www.curepsp.org", phone: "1-347-294-2873", description: "Leading PSP research and family support" },
      { name: "PSP Support Groups", url: "https://www.psp.org/support", description: "Connect with other families" }
    ],
    calmingNote: "PSP affects movement, not love. Your presence and touch still mean everything."
  },
  cbd: {
    title: "Corticobasal Degeneration (CBD)",
    duration: "Usually 6–8 years from diagnosis",
    durationNote: "Often misdiagnosed initially. Symptoms may appear 2+ years before correct diagnosis.",
    symptoms: ["One arm/hand stops working well", "Stiff limbs", "Jerky movements", "Speech problems", "Trouble with tasks", "Memory and thinking changes"],
    ltcSymptoms: ["Unable to dress or bathe", "Falls and mobility loss", "Swallowing difficulty", "Needs 24-hour supervision"],
    careNeeds: ["Occupational therapy critical", "Adaptive equipment", "Safety supervision", "Skilled nursing for complex care"],
    fiveYearCost: "$350,000–$550,000 (often requires facility care in later stages)",
    caregiverTips: ["The 'alien limb' phenomenon is real and distressing—reassure them", "One-handed techniques can preserve independence longer", "Frustration is common—it's the disease, not them"],
    resources: [
      { name: "CurePSP (supports CBD)", url: "https://www.curepsp.org", phone: "1-347-294-2873", description: "Research, care guides & support" },
      { name: "CBD Solutions", url: "https://cbdsolutions.org", description: "Family education and resources" }
    ],
    calmingNote: "CBD is confusing for everyone—you and your loved one. Take it one day at a time."
  },
  ftd_bvftd: {
    title: "Frontotemporal Dementia (bvFTD)",
    duration: "Often 7–13 years from first symptoms",
    durationNote: "Symptoms often start in the 50s or 60s. Behavior changes may appear years before diagnosis.",
    symptoms: ["Personality changes", "Less empathy than before", "Acting without thinking", "Less interest in things", "Trouble with choices", "Compulsive behaviors"],
    ltcSymptoms: ["Wandering or unsafe behavior", "Inability to recognize danger", "Needs constant supervision", "Aggression or agitation"],
    careNeeds: ["Someone nearby most of the time", "Calm, steady routines", "Safe spaces at home", "Staff trained in FTD specifically"],
    fiveYearCost: "$400,000–$700,000 (behavioral issues often require specialized memory care)",
    caregiverTips: ["It's okay to feel exhausted—this is hard", "Breaks help you keep going", "FTD-specific support groups understand what you're facing"],
    resources: [
      { name: "AFTD Helpline", url: "https://www.theaftd.org", phone: "1-866-507-7222", description: "Free support, education & local resources" },
      { name: "FTD Support Groups", url: "https://www.theaftd.org/support-services/", description: "Connect with other FTD caregivers" },
      { name: "AFTD Partners in FTD Care", url: "https://www.theaftd.org/for-professionals/", description: "Resources for care providers" }
    ],
    calmingNote: "These changes come from the illness, not from who they are. This is not your fault."
  },
  ftd_ppa: {
    title: "Primary Progressive Aphasia (PPA)",
    duration: "Often 7–12 years from first symptoms",
    durationNote: "Language problems appear first; other dementia symptoms develop over years.",
    symptoms: ["Hard to find the right words", "Trouble following talks", "Slower speech", "Reading gets harder", "Writing difficulty"],
    ltcSymptoms: ["Unable to communicate needs", "Swallowing problems", "Eventually needs full physical care", "May develop behavioral symptoms"],
    careNeeds: ["Speech therapy early on", "Picture boards or tablets", "Patient, trained helpers", "Swallowing care later"],
    fiveYearCost: "$300,000–$500,000 (may stay home longer with communication aids)",
    caregiverTips: ["Pictures and gestures work well", "Stay calm when words don't come", "Your presence matters most"],
    resources: [
      { name: "National Aphasia Association", url: "https://www.aphasia.org", phone: "1-800-922-4622", description: "Resources for all aphasia types" },
      { name: "AFTD (supports PPA)", url: "https://www.theaftd.org", phone: "1-866-507-7222", description: "PPA-specific family support" }
    ],
    calmingNote: "Love doesn't need words. Being there is enough."
  },
  vascular_dementia: {
    title: "Vascular Dementia",
    duration: "About 5 years on average; some live 10+ years",
    durationNote: "Often occurs after strokes. Progression may be stepwise rather than gradual.",
    symptoms: ["Thinking slows down", "Confusion comes and goes", "Walking gets harder", "Mood changes", "Bladder issues"],
    ltcSymptoms: ["Fall risk from gait problems", "Needs help with daily activities", "May have sudden declines", "Requires medication management"],
    careNeeds: ["Help to prevent falls", "Regular medicine schedule", "Physical therapy", "Flexible care for changing days"],
    fiveYearCost: "$300,000–$500,000 (depends on stroke severity and other conditions)",
    caregiverTips: ["Expect some sudden changes, then stable times", "Watch for signs of sadness—it's treatable", "Good days and hard days are normal"],
    resources: [
      { name: "Alzheimer's Association 24/7 Helpline", url: "https://www.alz.org", phone: "1-800-272-3900", description: "Covers all dementia types" },
      { name: "American Stroke Association", url: "https://www.stroke.org", phone: "1-888-478-7653", description: "Stroke prevention and recovery" }
    ],
    calmingNote: "Between the hard moments, they're still there. Cherish the good days."
  },
  alzheimers: {
    title: "Alzheimer's Disease",
    duration: "Usually 4–8 years from diagnosis; some live 20 years",
    durationNote: "Brain changes may begin 20+ years before symptoms. Most diagnoses occur in later stages.",
    symptoms: ["Memory loss", "Getting confused about time", "Trouble with daily tasks", "Mood shifts", "Difficulty with familiar places"],
    ltcSymptoms: ["Wandering and getting lost", "Forgetting to eat or take medicine", "Unable to dress or bathe", "May not recognize family"],
    careNeeds: ["More help over time", "Safe, calm spaces", "Help with eating later", "Personal care support", "24/7 supervision eventually"],
    fiveYearCost: "$350,000–$600,000 (most need memory care facility placement)",
    caregiverTips: ["Go along with their reality—it's kinder", "Keep things simple and calm", "Small moments of joy still matter"],
    resources: [
      { name: "Alzheimer's Association 24/7 Helpline", url: "https://www.alz.org", phone: "1-800-272-3900", description: "Always available, any question" },
      { name: "ALZConnected Community", url: "https://www.alzconnected.org", description: "Online caregiver community" },
      { name: "Alzheimer's Foundation of America", url: "https://alzfdn.org", phone: "1-866-232-8484", description: "Care guidance and support" }
    ],
    calmingNote: "A smile or hand-hold means everything, even without words."
  },
  lewy_body: {
    title: "Lewy Body Dementia",
    duration: "Usually 5–8 years from diagnosis; some live 15+ years",
    durationNote: "Often misdiagnosed as Parkinson's or Alzheimer's initially.",
    symptoms: ["Seeing things that aren't there", "Good hours and bad hours", "Stiff or slow movement", "Sleep troubles", "Acting out dreams"],
    ltcSymptoms: ["Fluctuating confusion requiring supervision", "Fall risk from movement problems", "Medication sensitivity is dangerous", "May need psychiatric support"],
    careNeeds: ["Very careful with medicines", "Flexible care plans", "Help at night", "Fall prevention"],
    fiveYearCost: "$400,000–$650,000 (hallucinations often require specialized care)",
    caregiverTips: ["Don't argue about what they see—stay calm", "Many medicines can make things worse—always check", "Each day may be completely different"],
    resources: [
      { name: "Lewy Body Dementia Association", url: "https://www.lbda.org", phone: "1-800-539-9767", description: "LBD Caregiver Link & education" },
      { name: "LBDA Caregiver Resources", url: "https://www.lbda.org/caregiving/", description: "Practical care guides" }
    ],
    calmingNote: "What they see feels real to them. Comfort works better than correction."
  },
  parkinsons: {
    title: "Parkinson's Disease",
    duration: "Many live 15–25 years with good care",
    durationNote: "Not immediately fatal; many live full lives. Dementia develops in about 50% eventually.",
    symptoms: ["Shaking", "Slower movement", "Stiff muscles", "Balance trouble", "Softer voice", "Smaller handwriting"],
    ltcSymptoms: ["Falls becoming frequent", "Freezing episodes", "Swallowing difficulty", "Dementia symptoms", "Medication timing critical"],
    careNeeds: ["Medicine timing is key", "Fall prevention", "Speech therapy", "Help with buttons and eating"],
    fiveYearCost: "$200,000–$400,000 (varies widely based on dementia development)",
    caregiverTips: ["Even small delays in medicine matter", "Movement exercises help a lot", "Watch for mood changes—depression is common and treatable"],
    resources: [
      { name: "Parkinson's Foundation Helpline", url: "https://www.parkinson.org", phone: "1-800-473-4636", description: "Free expert guidance" },
      { name: "Michael J. Fox Foundation", url: "https://www.michaeljfox.org", description: "Research and patient resources" },
      { name: "Davis Phinney Foundation", url: "https://www.davisphinneyfoundation.org", description: "Living well with Parkinson's" }
    ],
    calmingNote: "Tools and tricks can help them stay independent longer. Movement is medicine."
  },
  als: {
    title: "ALS (Lou Gehrig's Disease)",
    duration: "Usually 2–5 years from diagnosis; some live longer",
    durationNote: "A small percentage (about 10%) live 10+ years. Stephen Hawking was exceptional.",
    symptoms: ["Muscles get weaker", "Talking becomes hard", "Swallowing trouble", "Breathing gets harder", "Mind usually stays sharp"],
    ltcSymptoms: ["Unable to move independently", "Requires breathing support", "Feeding tube often needed", "24-hour skilled care required"],
    careNeeds: ["Needs change fast", "Communication devices early", "Breathing support", "Home modifications", "Specialized equipment"],
    fiveYearCost: "$300,000–$600,000 (equipment and 24-hour care are costly)",
    caregiverTips: ["Plan ahead—things change quickly", "Their mind is usually still sharp", "Include them in all choices—they're fully present"],
    resources: [
      { name: "ALS Association", url: "https://www.als.org", phone: "1-800-782-4747", description: "Care services and support" },
      { name: "ALS Care Connection", url: "https://www.als.org/navigating-als/care-services", description: "Equipment loans and respite" },
      { name: "Team Gleason", url: "https://teamgleason.org", description: "Technology and adventure" }
    ],
    calmingNote: "Their body is changing, but they are fully present. Include them in everything."
  },
  stroke: {
    title: "Stroke Recovery",
    duration: "Most healing in first 6 months; progress continues for years",
    durationNote: "Recovery timeline varies greatly. Some recover significantly; others have lasting disability.",
    symptoms: ["Weak on one side", "Speech changes", "Vision changes", "Thinking changes", "Difficulty swallowing"],
    ltcSymptoms: ["Unable to walk or transfer safely", "Cannot communicate basic needs", "Needs help with eating, bathing, dressing", "Requires monitoring for new strokes"],
    careNeeds: ["Therapy helps most in first year", "Fall prevention", "Daily task help", "Prevent another stroke"],
    fiveYearCost: "$150,000–$400,000 (depends on stroke severity and recovery)",
    caregiverTips: ["Progress takes time—be patient", "Celebrate small wins", "Watch for sadness—post-stroke depression is very common"],
    resources: [
      { name: "American Stroke Association", url: "https://www.stroke.org", phone: "1-888-478-7653", description: "Recovery resources and prevention" },
      { name: "National Stroke Association", url: "https://www.stroke.org/en/life-after-stroke", description: "Life after stroke support" }
    ],
    calmingNote: "Healing happens at its own pace. Every small step counts."
  },
  ms: {
    title: "Multiple Sclerosis",
    duration: "Most people live a nearly normal lifespan",
    durationNote: "MS is not immediately fatal. Most live 25–35 years after diagnosis with good care.",
    symptoms: ["Tiredness", "Walking trouble", "Numbness or tingling", "Vision problems", "Foggy thinking", "Bladder issues"],
    ltcSymptoms: ["Mobility loss requiring wheelchair", "Severe fatigue limiting activity", "Cognitive changes affecting safety", "May need help with daily activities"],
    careNeeds: ["Energy management", "Mobility help", "Stay cool (heat worsens symptoms)", "Bathroom accessibility"],
    fiveYearCost: "$150,000–$350,000 (highly variable; some need minimal care)",
    caregiverTips: ["Tiredness is real, even when invisible", "Symptoms change day to day", "Plan for flexibility—heat and stress worsen symptoms"],
    resources: [
      { name: "National MS Society", url: "https://www.nationalmssociety.org", phone: "1-800-344-4867", description: "MS Navigator program—free guidance" },
      { name: "Multiple Sclerosis Foundation", url: "https://msfocus.org", phone: "1-888-673-6287", description: "Cooling equipment and support" }
    ],
    calmingNote: "Unpredictable days are hard. It's okay to adjust plans—flexibility is kindness."
  },
  huntingtons: {
    title: "Huntington's Disease",
    duration: "Usually 15–20 years from first symptoms",
    durationNote: "Genetic disease; symptoms typically appear ages 30–50. Juvenile form progresses faster.",
    symptoms: ["Jerky movements (chorea)", "Thinking changes", "Mood swings", "Swallowing trouble", "Personality changes"],
    ltcSymptoms: ["Severe choking risk", "Falls from movement disorder", "Behavioral challenges", "Eventually bedbound", "Full assistance needed"],
    careNeeds: ["Movement specialists", "Mental health support", "Choking prevention", "Family needs support too", "Specialized HD care facilities"],
    fiveYearCost: "$400,000–$700,000 (behavioral needs often require specialized placement)",
    caregiverTips: ["Mood and personality issues often come first", "The whole family may need genetic counseling", "HD specialty clinics provide the best care"],
    resources: [
      { name: "Huntington's Disease Society of America", url: "https://hdsa.org", phone: "1-800-345-4372", description: "HD social workers and family services" },
      { name: "HDSA Youth Alliance", url: "https://hdsa.org/about-hdsa/hdsa-youth-alliance/", description: "Support for young family members" }
    ],
    calmingNote: "This touches the whole family. Support is there for everyone—you're not alone."
  },
  dementia_other: {
    title: "Other Dementia Types",
    duration: "Varies widely by type",
    durationNote: "Some rare dementias progress quickly; others more slowly. Ask your doctor about the specific type.",
    symptoms: ["Memory changes", "Confusion", "Personality shifts", "Difficulty with daily tasks"],
    ltcSymptoms: ["Supervision needs", "Help with daily activities", "Safety concerns", "May eventually need 24-hour care"],
    careNeeds: ["Depends on specific type", "Safety evaluation", "Appropriate supervision level", "Care team coordination"],
    fiveYearCost: "$300,000–$600,000 (similar to other dementias)",
    caregiverTips: ["Get a specific diagnosis if possible—it helps with planning", "Each dementia type has its own resources", "The Alzheimer's Association covers all dementia types"],
    resources: [
      { name: "Alzheimer's Association 24/7 Helpline", url: "https://www.alz.org", phone: "1-800-272-3900", description: "All dementia types" }
    ],
    calmingNote: "Whatever the diagnosis, your love and presence matter most."
  },
  cancer: {
    title: "Cancer (End-Stage)",
    duration: "Highly variable by type and stage",
    durationNote: "Prognosis depends on cancer type, stage, and treatment response. Ask oncology team.",
    symptoms: ["Pain", "Fatigue", "Weight loss", "Nausea", "Varies by cancer type"],
    ltcSymptoms: ["Unable to care for self", "Pain requiring management", "Weakness limiting mobility", "May need hospice care"],
    careNeeds: ["Pain management priority", "Palliative care team", "Hospice when appropriate", "Emotional support"],
    fiveYearCost: "$150,000–$400,000 (hospice is often covered by Medicare)",
    caregiverTips: ["Palliative care is not just for end of life—it helps with symptoms anytime", "Hospice provides incredible family support", "Ask about what to expect so you can plan"],
    resources: [
      { name: "American Cancer Society", url: "https://www.cancer.org", phone: "1-800-227-2345", description: "24/7 support and resources" },
      { name: "Cancer Care", url: "https://www.cancercare.org", phone: "1-800-813-4673", description: "Free counseling and financial help" },
      { name: "National Hospice and Palliative Care Org", url: "https://www.nhpco.org", description: "Find hospice providers" }
    ],
    calmingNote: "Being present is the most important thing you can do. Let professionals handle the medical details."
  },
  heart_failure: {
    title: "Congestive Heart Failure",
    duration: "About 5 years on average; many live longer with good care",
    durationNote: "Survival varies greatly with treatment. Some live 10+ years with managed CHF.",
    symptoms: ["Shortness of breath", "Swelling in legs", "Fatigue", "Difficulty sleeping flat"],
    ltcSymptoms: ["Unable to perform daily activities", "Frequent hospitalizations", "Needs oxygen support", "Mobility severely limited"],
    careNeeds: ["Medication management critical", "Salt and fluid restriction", "Daily weight monitoring", "Activity modification"],
    fiveYearCost: "$150,000–$300,000 (hospital readmissions are costly)",
    caregiverTips: ["Daily weights catch problems early", "Know the warning signs for calling the doctor", "Cardiac rehab helps quality of life"],
    resources: [
      { name: "American Heart Association", url: "https://www.heart.org", phone: "1-800-242-8721", description: "Heart failure resources" },
      { name: "Heart Failure Society of America", url: "https://hfsa.org", description: "Patient education materials" }
    ],
    calmingNote: "Many people live well with heart failure. Focus on quality of life and following the care plan."
  }
};

const getConditionDisplay = (condition: string): string => {
  const found = COMMON_DIAGNOSES.find(d => d.value === condition);
  return found?.label || condition.replace(/_/g, ' ');
};

export const DiagnosisSummary = ({ conditions }: DiagnosisSummaryProps) => {
  // Default to first condition expanded
  const [expandedCondition, setExpandedCondition] = useState<string | null>(
    conditions && conditions.length > 0 ? conditions[0] : null
  );

  if (!conditions || conditions.length === 0) return null;

  return (
    <Card className="mb-8 shadow-soft overflow-hidden w-full max-w-full">
      <div className="bg-rose-600 px-3 sm:px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <h2 className="font-heading text-lg font-semibold text-white">
            About Your Loved One's Condition
          </h2>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <p className="text-sm text-muted-foreground mb-4">
          Understanding the journey ahead—typical timeline, care needs, costs, and where to get help.
        </p>
        
        <div className="space-y-3">
          {conditions.map((condition) => {
            const data = diseaseData[condition];
            const isExpanded = expandedCondition === condition;
            
            if (!data) {
              return (
                <div key={condition} className="p-4 bg-muted/30 rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span className="font-medium">{getConditionDisplay(condition)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    While we don't have detailed information for this specific condition, the resources 
                    from the Alzheimer's Association (1-800-272-3900) can help with any caregiving questions.
                  </p>
                </div>
              );
            }

            return (
              <div key={condition} className="border rounded-lg overflow-hidden bg-card">
                <button
                  onClick={() => setExpandedCondition(isExpanded ? null : condition)}
                  className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{data.title}</span>
                      <p className="text-xs text-muted-foreground mt-0.5">{data.duration}</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-5 space-y-5 border-t bg-muted/5">
                    
                    {/* Duration Section */}
                    <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-amber-900 dark:text-amber-200 text-sm">Typical Timeline</h4>
                          <p className="text-sm text-amber-800 dark:text-amber-300 font-medium mt-1">{data.duration}</p>
                          <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">{data.durationNote}</p>
                        </div>
                      </div>
                    </div>

                    {/* Cost Section */}
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      <div className="flex items-start gap-3">
                        <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">Typical 5-Year Care Cost</h4>
                          <p className="text-sm text-emerald-800 dark:text-emerald-300 font-medium mt-1">{data.fiveYearCost}</p>
                          <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">
                            Medicaid can cover most of this. That's why you're here.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Symptoms requiring LTC */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-rose-600" />
                        <h4 className="font-semibold text-sm">Signs That Require Long-Term Care</h4>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {data.ltcSymptoms.map((s, i) => (
                          <li key={i} className="text-sm flex items-start gap-2 bg-muted/50 rounded-md p-2">
                            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-2 flex-shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What They'll Need */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Care They'll Need</h4>
                      <ul className="space-y-1.5">
                        {data.careNeeds.map((n, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* For You, the Caregiver */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">For You, the Caregiver</h4>
                      <ul className="space-y-1.5">
                        {data.caregiverTips.map((t, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Calming Note */}
                    <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <p className="text-sm text-blue-800 dark:text-blue-200 italic leading-relaxed">
                        💙 {data.calmingNote}
                      </p>
                    </div>

                    {/* Resources with Phone Numbers */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Get Help & Support</h4>
                      <div className="grid gap-2">
                        {data.resources.map((r, i) => (
                          <a
                            key={i}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-3 p-3 bg-primary/5 hover:bg-primary/10 rounded-lg border border-primary/20 transition-colors group"
                          >
                            <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <span className="font-medium text-primary group-hover:underline block">{r.name}</span>
                              {r.phone && (
                                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                                  <Phone className="w-3 h-3" />
                                  <span>{r.phone}</span>
                                </div>
                              )}
                              {r.description && (
                                <p className="text-xs text-muted-foreground mt-0.5">{r.description}</p>
                              )}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};
