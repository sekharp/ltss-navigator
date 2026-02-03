import { Heart, Brain, Users, Phone, ExternalLink, Clock, AlertCircle, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { COMMON_DIAGNOSES } from "@/types/enhanced";

interface DiseaseGuidanceProps {
  conditions: string[];
}

// Disease-specific guidance with compassion and dignity
const diseaseGuidance: Record<string, {
  title: string;
  message: string;
  symptoms: string[];
  ltcNeeds: string[];
  duration: string;
  careConsiderations: string[];
  supportResources: { name: string; url: string; phone?: string }[];
  familyTip: string;
}> = {
  // FTD variants
  ftd_bvftd: {
    title: "Frontotemporal Dementia (bvFTD)",
    message: "Behavioral variant FTD brings unique challenges that most people don't understand. Your loved one's personality changes, impulsivity, and judgment difficulties are symptoms of the disease—not choices they're making. You are doing something incredibly hard, and it's okay to feel overwhelmed.",
    symptoms: [
      "Dramatic personality and behavior changes",
      "Loss of empathy and social awareness",
      "Impulsive or inappropriate behavior",
      "Compulsive eating or dietary changes",
      "Apathy and loss of motivation",
      "Poor judgment and decision-making"
    ],
    ltcNeeds: [
      "24-hour supervision due to impulsive behaviors and wandering risk",
      "Behavioral management expertise (not all facilities have FTD experience)",
      "Structured environment with consistent routines",
      "Safety modifications to prevent harm from impulsive actions",
      "Eventually full assistance with all activities of daily living"
    ],
    duration: "Typically 7-13 years from symptom onset to end of life. Average survival after diagnosis is 6-8 years, though this varies widely.",
    careConsiderations: [
      "24-hour supervision is often needed due to impulsive behaviors and poor judgment",
      "Structured routines and calm environments help reduce agitation",
      "Caregivers need respite—behavioral symptoms are exhausting for families",
      "Specialized memory care with FTD experience is valuable; not all facilities understand behavioral symptoms"
    ],
    supportResources: [
      { name: "The Association for Frontotemporal Degeneration (AFTD)", url: "https://www.theaftd.org", phone: "1-866-507-7222" },
      { name: "AFTD Helpline (free support)", url: "https://www.theaftd.org/support-services/helpline/" }
    ],
    familyTip: "Grief for FTD is different—you're mourning someone who is still here. This is called 'ambiguous loss,' and support groups specifically for FTD families can help."
  },
  ftd_ppa: {
    title: "Primary Progressive Aphasia (PPA)",
    message: "When language fades, connection doesn't have to. Your loved one is still the person you know—they're just losing the words to show it. Finding new ways to communicate takes patience, but meaningful connection is still possible.",
    symptoms: [
      "Progressive difficulty finding words",
      "Trouble understanding spoken or written language",
      "Grammatical errors in speech and writing",
      "Slow, effortful speech",
      "Problems with reading and spelling",
      "Later: behavioral changes and memory problems"
    ],
    ltcNeeds: [
      "Speech and language therapy to maximize communication",
      "Alternative communication tools (picture boards, tablets)",
      "Patient caregivers trained in non-verbal communication",
      "Swallowing therapy and modified diet as disease progresses",
      "Eventually full assistance with ADLs as cognition declines"
    ],
    duration: "Typically 7-12 years from first symptoms. Language symptoms usually progress for 2-3 years before other cognitive changes appear.",
    careConsiderations: [
      "Speech therapy can help maximize remaining communication abilities",
      "Visual aids, gestures, and written communication become important tools",
      "Frustration is common—validate their feelings even when words fail",
      "As the disease progresses, swallowing difficulties may require dietary changes"
    ],
    supportResources: [
      { name: "The Association for Frontotemporal Degeneration (AFTD)", url: "https://www.theaftd.org", phone: "1-866-507-7222" },
      { name: "National Aphasia Association", url: "https://www.aphasia.org" }
    ],
    familyTip: "Keep communicating, even when responses are limited. Your presence and tone matter more than words."
  },
  // Vascular Dementia
  vascular_dementia: {
    title: "Vascular Dementia",
    message: "Vascular dementia often follows a 'stepwise' pattern—periods of stability followed by sudden declines, usually after small strokes. This unpredictability is challenging for families, but understanding the pattern helps you prepare and respond.",
    symptoms: [
      "Slowed thinking and difficulty with planning",
      "Problems with concentration and attention",
      "Confusion that may come and go",
      "Memory problems (often less severe than Alzheimer's early on)",
      "Depression and mood changes",
      "Walking difficulties and balance problems",
      "Bladder control issues"
    ],
    ltcNeeds: [
      "Fall prevention and mobility assistance (gait problems are common)",
      "Cardiovascular health management to prevent further strokes",
      "Consistent medication management for blood pressure, cholesterol",
      "Supervision that can adjust to fluctuating cognitive abilities",
      "Physical therapy to maintain mobility",
      "Eventually 24-hour care as decline progresses"
    ],
    duration: "Average survival after diagnosis is 5 years, though this varies significantly based on underlying cardiovascular health and prevention of additional strokes. Some people live 10+ years with good management.",
    careConsiderations: [
      "Preventing additional strokes through medication and lifestyle is crucial",
      "Expect a 'stepwise' decline rather than gradual—stability, then sudden changes",
      "Depression is very common and treatable; watch for signs",
      "Good days and bad days are normal; adapt care to current ability"
    ],
    supportResources: [
      { name: "Alzheimer's Association 24/7 Helpline", url: "https://www.alz.org", phone: "1-800-272-3900" },
      { name: "American Stroke Association", url: "https://www.stroke.org", phone: "1-888-478-7653" }
    ],
    familyTip: "The person you love is still there between the strokes. Cherish the stable periods and don't blame yourself for the declines—they're the disease, not something you caused."
  },
  // Alzheimer's
  alzheimers: {
    title: "Alzheimer's Disease",
    message: "Caring for someone with Alzheimer's is a marathon, not a sprint. Each stage brings new challenges, but also opportunities to connect in different ways. You are not alone—millions of families walk this path.",
    symptoms: [
      "Memory loss that disrupts daily life",
      "Difficulty planning or solving problems",
      "Confusion with time or place",
      "Trouble understanding visual images and spatial relationships",
      "Problems with words in speaking or writing",
      "Misplacing things and losing ability to retrace steps",
      "Changes in mood, personality, and behavior"
    ],
    ltcNeeds: [
      "Progressive increase in supervision from occasional to 24-hour",
      "Assistance with all activities of daily living in later stages",
      "Memory care environment with secure perimeter for wandering",
      "Specialized feeding assistance as swallowing becomes difficult",
      "Incontinence care in moderate to late stages",
      "End-of-life comfort care"
    ],
    duration: "Average of 4-8 years after diagnosis, though people can live 20 years or more. The disease typically progresses through early, middle, and late stages over this time.",
    careConsiderations: [
      "Memory care environments with consistent routines reduce confusion and anxiety",
      "Validation therapy often works better than reality orientation—meet them where they are",
      "Safety becomes paramount: wandering prevention, fall risks, and medication management",
      "Planning for progression is important; care needs will increase over time"
    ],
    supportResources: [
      { name: "Alzheimer's Association 24/7 Helpline", url: "https://www.alz.org", phone: "1-800-272-3900" },
      { name: "ALZConnected Online Community", url: "https://www.alzconnected.org" }
    ],
    familyTip: "Focus on moments, not memories. A shared smile or held hand can mean everything, even if they don't remember your name."
  },
  // Lewy Body
  lewy_body: {
    title: "Lewy Body Dementia",
    message: "Lewy body dementia can be unpredictable—good days and bad days, fluctuating symptoms, and vivid hallucinations that feel real. Understanding this pattern helps families prepare and respond with patience.",
    symptoms: [
      "Visual hallucinations (often detailed and recurring)",
      "Fluctuating cognition and alertness throughout the day",
      "Parkinson's-like movement symptoms (tremor, stiffness, slow movement)",
      "REM sleep behavior disorder (acting out dreams)",
      "Severe sensitivity to antipsychotic medications",
      "Depression and apathy",
      "Problems with attention and spatial perception"
    ],
    ltcNeeds: [
      "Caregivers trained to manage fluctuating symptoms",
      "Safe environment for movement difficulties and fall risk",
      "Careful medication management (many common drugs are dangerous)",
      "Night supervision due to sleep disturbances",
      "Flexibility to adjust care based on daily fluctuations",
      "Eventually full personal care assistance"
    ],
    duration: "Average survival is 5-8 years after symptoms begin, though some people live 15+ years. Progression is often faster than Alzheimer's.",
    careConsiderations: [
      "Visual hallucinations are common—don't argue, gently redirect instead",
      "Extreme sensitivity to certain medications (especially antipsychotics) requires careful medical management",
      "Sleep disturbances and REM sleep behavior disorder may need intervention",
      "Movement symptoms similar to Parkinson's may develop"
    ],
    supportResources: [
      { name: "Lewy Body Dementia Association", url: "https://www.lbda.org", phone: "1-800-539-9767" },
      { name: "Lewy Body Dementia Resource Center", url: "https://www.lbda.org/resources" }
    ],
    familyTip: "Their hallucinations feel real to them. Respond with reassurance, not correction."
  },
  // Parkinson's
  parkinsons: {
    title: "Parkinson's Disease",
    message: "Parkinson's affects so much more than movement. Your loved one may be dealing with tremors, stiffness, sleep issues, and emotional changes—all while navigating a complex medication schedule. Your support makes a real difference.",
    symptoms: [
      "Tremor (shaking), often starting in one hand",
      "Slowness of movement (bradykinesia)",
      "Muscle stiffness and rigidity",
      "Balance problems and falls",
      "Soft or slurred speech",
      "Writing changes (small, cramped handwriting)",
      "Non-motor symptoms: depression, sleep problems, constipation, cognitive changes"
    ],
    ltcNeeds: [
      "Strict medication timing (even 30-minute delays affect symptoms)",
      "Fall prevention and physical therapy",
      "Speech and swallowing therapy",
      "Assistance with fine motor tasks (buttons, eating)",
      "As disease advances: mobility assistance, personal care, cognitive support",
      "In late stages: full-time skilled nursing care"
    ],
    duration: "Life expectancy is near-normal with good treatment for many years. Most people live 15-25 years with the disease. Advanced stages requiring full-time care typically occur 10-15 years after diagnosis.",
    careConsiderations: [
      "Medication timing is critical—even small delays can significantly affect symptoms",
      "Fall prevention is essential; physical therapy can help maintain mobility",
      "Cognitive changes may develop in later stages",
      "Depression and anxiety are common and treatable"
    ],
    supportResources: [
      { name: "Parkinson's Foundation Helpline", url: "https://www.parkinson.org", phone: "1-800-473-4636" },
      { name: "Michael J. Fox Foundation", url: "https://www.michaeljfox.org" }
    ],
    familyTip: "Encourage independence where possible. Adaptive equipment can help maintain dignity and autonomy."
  },
  // ALS
  als: {
    title: "ALS (Lou Gehrig's Disease)",
    message: "ALS is one of the most challenging diagnoses a family can face. The rapid progression means planning ahead is crucial, but so is treasuring the present. Your loved one's mind often remains sharp—honor that.",
    symptoms: [
      "Muscle weakness, typically starting in hands, feet, or limbs",
      "Twitching and cramping of muscles",
      "Slurred speech and difficulty swallowing",
      "Difficulty breathing as respiratory muscles weaken",
      "Loss of ability to walk, use hands, speak, and eventually breathe",
      "Cognition usually remains intact (though 15% develop dementia)"
    ],
    ltcNeeds: [
      "Rapidly escalating care needs over months, not years",
      "Assistive technology: communication devices, power wheelchairs",
      "Home modifications: ramps, hospital bed, lift equipment",
      "Respiratory support: BiPAP, potentially ventilator decision",
      "Feeding tube consideration as swallowing fails",
      "24-hour skilled nursing care in later stages"
    ],
    duration: "Average survival is 2-5 years from diagnosis. About 10% live 10+ years. Progression is typically rapid—care needs change monthly.",
    careConsiderations: [
      "Care needs increase rapidly; early planning for assistive technology and home modifications is essential",
      "Communication devices should be explored early, before speech is significantly affected",
      "Respiratory support often becomes necessary; discuss preferences with medical team",
      "ALS clinics provide comprehensive, coordinated care"
    ],
    supportResources: [
      { name: "ALS Association", url: "https://www.als.org", phone: "1-800-782-4747" },
      { name: "ALS Care Services", url: "https://www.als.org/local-support/care-services" }
    ],
    familyTip: "Their body is changing, but they are still fully present. Include them in all decisions about their care."
  },
  // PSP
  psp: {
    title: "Progressive Supranuclear Palsy (PSP)",
    message: "PSP is rare and often misunderstood. The balance problems and eye movement difficulties make everyday tasks challenging. Your patience with their slower pace honors their dignity.",
    symptoms: [
      "Loss of balance and frequent falls (often backward)",
      "Difficulty moving eyes, especially looking down",
      "Stiff, slow movements",
      "Speech problems (slurred, slow)",
      "Swallowing difficulties",
      "Cognitive changes: slowed thinking, personality changes",
      "Facial expression appears frozen or mask-like"
    ],
    ltcNeeds: [
      "Intensive fall prevention (falls are the hallmark of PSP)",
      "Speech and swallowing therapy from early stages",
      "Modified diet for swallowing safety",
      "Eye care and visual aids for reading difficulties",
      "Wheelchair relatively early due to fall risk",
      "Full-time care typically needed within 3-5 years of diagnosis"
    ],
    duration: "Average survival is 5-9 years from first symptoms, 3-5 years from diagnosis. Progression is faster than Parkinson's.",
    careConsiderations: [
      "High fall risk requires constant attention to environment safety",
      "Swallowing difficulties are common; speech therapy and dietary modifications help",
      "Eye movement problems affect reading and following conversations",
      "Cognitive changes differ from Alzheimer's—planning and judgment are often affected first"
    ],
    supportResources: [
      { name: "CurePSP", url: "https://www.psp.org", phone: "1-800-457-4777" },
      { name: "PSP Support Groups", url: "https://www.psp.org/resources/" }
    ],
    familyTip: "Their facial expression may seem flat or stern—this is the disease. They still feel your love and care."
  },
  // CBD
  ftd_cbd: {
    title: "Corticobasal Degeneration (CBD)",
    message: "CBD is one of the rarest and most complex neurological conditions. The combination of movement problems on one side of the body and cognitive changes creates unique challenges. Getting an accurate diagnosis can be difficult, and that uncertainty is hard for families.",
    symptoms: [
      "Movement problems typically affecting one side of the body",
      "Alien limb phenomenon (limb moves on its own)",
      "Difficulty with coordination and balance",
      "Stiff, slow movements similar to Parkinson's",
      "Speech and swallowing problems",
      "Cognitive decline and personality changes",
      "Difficulty with learned motor tasks (apraxia)"
    ],
    ltcNeeds: [
      "Physical and occupational therapy throughout the disease",
      "Assistance with tasks requiring coordination",
      "Fall prevention as balance deteriorates",
      "Communication support as speech declines",
      "Modified diet for swallowing difficulties",
      "Full personal care as the disease advances"
    ],
    duration: "Average survival is 6-8 years from symptom onset. Progression is gradual but steady, with most people needing full-time care within 5 years.",
    careConsiderations: [
      "One-sided symptoms may be confusing—the 'alien limb' can be distressing",
      "Apraxia makes familiar tasks difficult even when strength remains",
      "Depression is common and treatable",
      "Care needs increase steadily; plan ahead for full-time support"
    ],
    supportResources: [
      { name: "CurePSP (also covers CBD)", url: "https://www.psp.org", phone: "1-800-457-4777" },
      { name: "The Association for Frontotemporal Degeneration", url: "https://www.theaftd.org", phone: "1-866-507-7222" }
    ],
    familyTip: "The 'alien limb' symptom can be frightening. Reassure your loved one that this is a known symptom and not something they can control."
  },
  // Stroke
  stroke: {
    title: "Stroke Recovery",
    message: "Recovery after stroke is possible, and early rehabilitation matters tremendously. Every person's recovery is different—some changes are temporary, others permanent. Focus on progress, not perfection.",
    symptoms: [
      "Weakness or paralysis on one side of the body",
      "Speech and language problems (aphasia)",
      "Vision problems",
      "Memory and thinking difficulties",
      "Emotional changes (depression, anxiety, mood swings)",
      "Swallowing difficulties",
      "Pain or unusual sensations"
    ],
    ltcNeeds: [
      "Intensive rehabilitation (PT, OT, speech therapy) in first 3-6 months",
      "Assistance with mobility and transfers",
      "Home modifications for one-sided weakness",
      "Ongoing therapy to maintain and improve function",
      "Supervision for safety depending on cognitive effects",
      "Needs vary widely—some regain independence, others need long-term care"
    ],
    duration: "Stroke is an event, not a progressive disease. Most recovery happens in the first 3-6 months, but improvement can continue for years. Long-term care needs depend on stroke severity and rehabilitation success.",
    careConsiderations: [
      "Intensive rehabilitation in the first months can significantly improve outcomes",
      "One-sided weakness requires safety adaptations and physical therapy",
      "Speech and language therapy helps with communication and swallowing",
      "Emotional changes (including depression) are common after stroke"
    ],
    supportResources: [
      { name: "American Stroke Association", url: "https://www.stroke.org", phone: "1-888-478-7653" },
      { name: "Stroke Support Groups", url: "https://www.stroke.org/en/stroke-connection/stroke-connection-home" }
    ],
    familyTip: "Celebrate small victories. Each step forward matters."
  },
  // MS
  multiple_sclerosis: {
    title: "Multiple Sclerosis",
    message: "MS is unpredictable—symptoms can come and go, and no two days may be alike. This uncertainty is exhausting for both your loved one and you. Learning to adapt together is part of the journey.",
    symptoms: [
      "Fatigue (one of the most common and limiting symptoms)",
      "Numbness or tingling in limbs",
      "Muscle weakness and spasticity",
      "Balance and coordination problems",
      "Vision problems (blurred vision, double vision)",
      "Bladder and bowel dysfunction",
      "Cognitive 'fog' (trouble with memory, attention, processing)",
      "Heat sensitivity"
    ],
    ltcNeeds: [
      "Flexible care that adapts to good days and bad days",
      "Mobility assistance (cane, walker, wheelchair) as disease progresses",
      "Fatigue management and activity pacing",
      "Temperature-controlled environment (heat worsens symptoms)",
      "Bladder and bowel care",
      "In advanced MS: full personal care and positioning assistance"
    ],
    duration: "Life expectancy is only slightly reduced (5-10 years less than average). Most people live 25-35+ years with MS. About 15% have a severe, rapidly progressive form.",
    careConsiderations: [
      "Fatigue management is crucial; pacing activities helps conserve energy",
      "Heat sensitivity can worsen symptoms; climate control matters",
      "Cognitive 'fog' is real and frustrating—patient communication helps",
      "Mobility aids should be embraced, not resisted, when they improve quality of life"
    ],
    supportResources: [
      { name: "National MS Society", url: "https://www.nationalmssociety.org", phone: "1-800-344-4867" },
      { name: "MS Navigator Program", url: "https://www.nationalmssociety.org/Resources-Support/Find-Support/Connect-with-an-MS-Navigator" }
    ],
    familyTip: "Invisible symptoms like fatigue and pain are just as real as visible ones. Trust what they tell you."
  },
  // Huntington's
  huntingtons: {
    title: "Huntington's Disease",
    message: "Huntington's affects the whole family—not just the person with the diagnosis. The combination of movement, cognitive, and psychiatric symptoms requires comprehensive support. You don't have to navigate this alone.",
    symptoms: [
      "Involuntary jerking movements (chorea)",
      "Muscle problems: rigidity, contractures",
      "Slow eye movements",
      "Difficulty with speech and swallowing",
      "Cognitive decline: trouble organizing, planning, multitasking",
      "Psychiatric symptoms: depression, irritability, apathy, OCD behaviors",
      "Weight loss despite adequate calories"
    ],
    ltcNeeds: [
      "Behavioral and psychiatric management (often before physical symptoms)",
      "Fall prevention as chorea affects balance",
      "Swallowing management to prevent choking (leading cause of death)",
      "High-calorie diet to combat weight loss",
      "Communication support as speech deteriorates",
      "Full-time care in later stages; average 15-20 years disease duration"
    ],
    duration: "Typically 15-20 years from symptom onset to end of life. Average age of onset is 30-50. Juvenile HD (under 20) progresses faster, usually 10-15 years.",
    careConsiderations: [
      "Behavioral and psychiatric symptoms often need treatment before movement symptoms",
      "Swallowing difficulties require careful attention to prevent choking",
      "Genetic implications affect family planning—genetic counseling is available",
      "Care needs increase over 15-20 years; planning ahead helps families"
    ],
    supportResources: [
      { name: "Huntington's Disease Society of America", url: "https://hdsa.org", phone: "1-800-345-4372" },
      { name: "HDSA Social Workers", url: "https://hdsa.org/find-help/" }
    ],
    familyTip: "Irritability and apathy are symptoms, not rejection. Your presence still matters deeply."
  },
  // MSA
  msa: {
    title: "Multiple System Atrophy (MSA)",
    message: "MSA is a rare and challenging condition that affects multiple body systems. The combination of movement problems and autonomic dysfunction (blood pressure, bladder, digestion) requires coordinated care from multiple specialists.",
    symptoms: [
      "Parkinson's-like symptoms: slow movement, stiffness, tremor",
      "Cerebellar symptoms: poor coordination, unsteady gait",
      "Autonomic dysfunction: blood pressure drops, bladder problems, constipation",
      "Sleep disorders including vocal cord problems during sleep",
      "Speech and swallowing difficulties",
      "Erectile dysfunction (often an early symptom)"
    ],
    ltcNeeds: [
      "Blood pressure management (dangerous drops upon standing)",
      "Bladder care (catheterization often needed)",
      "Fall prevention due to blood pressure and balance issues",
      "Speech and swallowing therapy",
      "Sleep study and CPAP/BiPAP for breathing issues during sleep",
      "Full-time care typically needed within 5 years"
    ],
    duration: "Average survival is 6-10 years from first symptoms, 3-5 years from diagnosis. Progression is faster than Parkinson's.",
    careConsiderations: [
      "Blood pressure drops can cause falls and fainting—rise slowly, use compression stockings",
      "Bladder issues need proactive management",
      "Sleep-related breathing problems can be dangerous and need treatment",
      "Progression is steady; plan ahead for increasing care needs"
    ],
    supportResources: [
      { name: "The MSA Coalition", url: "https://www.multiplesystematrophy.org", phone: "1-866-737-5999" },
      { name: "Parkinson's Foundation (MSA info)", url: "https://www.parkinson.org" }
    ],
    familyTip: "MSA affects so many body systems that it can feel overwhelming. Take it one symptom at a time and build your care team."
  },
  // Heart Failure
  heart_failure: {
    title: "Congestive Heart Failure",
    message: "Living with heart failure means learning to manage symptoms day by day. Breathlessness and fatigue can be limiting, but with proper care, quality of life can be maintained.",
    symptoms: [
      "Shortness of breath, especially with activity or lying down",
      "Fatigue and weakness",
      "Swelling in legs, ankles, and feet",
      "Rapid or irregular heartbeat",
      "Persistent cough or wheezing",
      "Weight gain from fluid retention",
      "Decreased ability to exercise"
    ],
    ltcNeeds: [
      "Daily weight and symptom monitoring",
      "Medication management (often 5+ medications)",
      "Salt and fluid restriction compliance",
      "Activity assistance based on current heart function",
      "Oxygen therapy if needed",
      "In advanced stages: hospice or palliative care focus"
    ],
    duration: "Variable—depends on stage and management. Many people live 5-10+ years with good treatment. Advanced heart failure (Stage D) has 50% 1-year survival. Unlike dementia, heart failure can sometimes improve with treatment.",
    careConsiderations: [
      "Daily weight monitoring helps catch fluid buildup early",
      "Salt and fluid restrictions are often necessary",
      "Activity pacing prevents overexertion while maintaining strength",
      "Medication management is complex but essential"
    ],
    supportResources: [
      { name: "American Heart Association", url: "https://www.heart.org", phone: "1-800-242-8721" },
      { name: "Heart Failure Patient Support", url: "https://www.heart.org/en/health-topics/heart-failure/living-with-heart-failure" }
    ],
    familyTip: "Good days and hard days will come. Help them enjoy the good ones without guilt."
  },
  // Cancer
  cancer: {
    title: "Cancer Care",
    message: "A cancer diagnosis changes everything. Whether you're facing active treatment or managing long-term effects, the emotional and physical toll is real. Support is available at every stage.",
    symptoms: [
      "Varies widely by cancer type and stage",
      "Fatigue (one of the most common symptoms)",
      "Pain at the cancer site or throughout the body",
      "Unintended weight loss or gain",
      "Treatment side effects: nausea, hair loss, immune suppression",
      "Emotional distress: anxiety, depression, fear"
    ],
    ltcNeeds: [
      "Varies dramatically by cancer type, stage, and treatment",
      "During treatment: help with daily tasks, transportation, medications",
      "Recovery support: physical therapy, nutrition, emotional support",
      "For advanced cancer: palliative care to manage symptoms",
      "Hospice care when treatment is no longer effective"
    ],
    duration: "Highly variable—from cure to months, depending on cancer type and stage. Many cancers are now chronic conditions managed over years. Your oncology team can provide prognosis specific to your situation.",
    careConsiderations: [
      "Treatment side effects may require significant support and adaptation",
      "Palliative care can improve quality of life at any stage (not just end of life)",
      "Fatigue is one of the most common and limiting symptoms",
      "Emotional support for both patient and caregivers is essential"
    ],
    supportResources: [
      { name: "American Cancer Society", url: "https://www.cancer.org", phone: "1-800-227-2345" },
      { name: "Cancer Care Counseling", url: "https://www.cancercare.org" }
    ],
    familyTip: "You don't need to be strong all the time. It's okay to cry together."
  },
  // COPD
  copd: {
    title: "COPD/Chronic Lung Disease",
    message: "Living with COPD means learning to manage breathlessness while maintaining quality of life. With the right support, many people live well with this condition for years.",
    symptoms: [
      "Shortness of breath, especially with activity",
      "Chronic cough, often with mucus",
      "Wheezing and chest tightness",
      "Frequent respiratory infections",
      "Fatigue and reduced stamina",
      "Weight loss in advanced stages",
      "Blue lips or fingernails (low oxygen)"
    ],
    ltcNeeds: [
      "Oxygen therapy (often 24/7 in later stages)",
      "Medication management including inhalers",
      "Pulmonary rehabilitation and breathing exercises",
      "Activity pacing and energy conservation",
      "Respiratory infection prevention",
      "Nutritional support for weight maintenance"
    ],
    duration: "Variable depending on severity. With good management, many live 10-20 years. Frequent exacerbations shorten life expectancy.",
    careConsiderations: [
      "Energy conservation techniques help maintain independence",
      "Breathing exercises and pulmonary rehab significantly improve quality of life",
      "Oxygen equipment requires training and home safety adjustments",
      "Plan for increased care needs during respiratory infections"
    ],
    supportResources: [
      { name: "American Lung Association", url: "https://www.lung.org", phone: "1-800-586-4872" },
      { name: "COPD Foundation", url: "https://www.copdfoundation.org", phone: "1-866-316-2673" }
    ],
    familyTip: "Panic worsens breathlessness. Staying calm and using relaxation techniques together helps."
  },
  // Kidney Disease
  kidney_disease: {
    title: "Chronic Kidney Disease",
    message: "Kidney disease often progresses slowly, and early management can delay or prevent the need for dialysis. Understanding the stages helps you plan for changing care needs.",
    symptoms: [
      "Often no symptoms until advanced stages",
      "Fatigue and weakness",
      "Swelling in legs, ankles, and feet",
      "Decreased urine output",
      "Nausea and loss of appetite",
      "Confusion or difficulty concentrating",
      "Persistent itching"
    ],
    ltcNeeds: [
      "Dietary restrictions (protein, sodium, potassium, phosphorus)",
      "Medication management for blood pressure, diabetes, anemia",
      "Regular lab monitoring and doctor visits",
      "Dialysis (3x/week, 4 hours each) if kidneys fail",
      "Assistance with fatigue and limited stamina",
      "Transplant evaluation if appropriate"
    ],
    duration: "Variable—depends on underlying cause and management. Many people live 10-30 years with CKD. Dialysis patients average 5-10 years, though many live longer.",
    careConsiderations: [
      "Strict dietary management is essential but challenging",
      "Dialysis is exhausting—plan for recovery time",
      "Medication lists are long; organized systems help",
      "Depression is common and treatable"
    ],
    supportResources: [
      { name: "National Kidney Foundation", url: "https://www.kidney.org", phone: "1-800-622-9010" },
      { name: "American Kidney Fund", url: "https://www.kidneyfund.org", phone: "1-866-300-2900" }
    ],
    familyTip: "Dialysis days are hard. Plan for rest and low-key activities afterward."
  },
  // Frailty
  frailty: {
    title: "Age-Related Frailty",
    message: "Frailty isn't inevitable aging—it's a clinical condition that often can be improved with proper interventions. Understanding and addressing it early makes a difference.",
    symptoms: [
      "Unintentional weight loss",
      "Weakness and reduced grip strength",
      "Slow walking speed",
      "Exhaustion from minor activities",
      "Low physical activity levels",
      "Increased fall risk",
      "Slow recovery from illness"
    ],
    ltcNeeds: [
      "Fall prevention and home safety modifications",
      "Nutrition support to prevent weight loss",
      "Strength and balance exercises (even gentle ones help)",
      "Assistance with activities of daily living",
      "Regular monitoring for decline",
      "Careful medication review (polypharmacy common)"
    ],
    duration: "Frailty can be stable, improve, or worsen. With intervention, many people stabilize or improve. Average survival is 3-7 years, but this varies widely.",
    careConsiderations: [
      "Exercise—even gentle—can improve frailty; it's never too late",
      "Adequate protein and nutrition are essential",
      "Review all medications; some may contribute to frailty",
      "Prevent infections and treat them aggressively"
    ],
    supportResources: [
      { name: "Eldercare Locator", url: "https://eldercare.acl.gov", phone: "1-800-677-1116" },
      { name: "National Council on Aging", url: "https://www.ncoa.org" }
    ],
    familyTip: "Small improvements matter. Even 10 minutes of standing or walking helps maintain strength."
  },
  // Dementia Other
  dementia_other: {
    title: "Other Forms of Dementia",
    message: "There are many types of dementia beyond the common ones. While the specific name may be unclear, the need for support and planning is the same.",
    symptoms: [
      "Memory loss that disrupts daily life",
      "Difficulty with planning and problem-solving",
      "Confusion about time and place",
      "Changes in personality or behavior",
      "Difficulty communicating",
      "Poor judgment and decision-making",
      "Withdrawal from work or social activities"
    ],
    ltcNeeds: [
      "Progressive increase in supervision and assistance",
      "Safe environment with consistent routines",
      "Help with personal care as abilities decline",
      "Medication management",
      "Eventually 24-hour care for safety",
      "End-of-life planning and comfort care"
    ],
    duration: "Most dementias progress over 5-15 years. Work with specialists to understand the likely trajectory for your specific diagnosis.",
    careConsiderations: [
      "Routine and consistency reduce confusion and anxiety",
      "Focus on remaining abilities, not losses",
      "Safety becomes paramount as judgment declines",
      "Plan ahead for increased care needs"
    ],
    supportResources: [
      { name: "Alzheimer's Association 24/7 Helpline", url: "https://www.alz.org", phone: "1-800-272-3900" },
      { name: "Dementia Care Support", url: "https://www.alz.org/help-support/caregiving" }
    ],
    familyTip: "You don't need a specific diagnosis to get support. The caregiving challenges are similar across dementia types."
  }
};

// Default guidance for conditions not in the detailed list
const defaultGuidance = {
  message: "Every caregiving journey is unique. Whatever condition your loved one faces, know that your dedication and love make a profound difference in their life.",
  careConsiderations: [
    "Learn as much as you can about the specific condition",
    "Connect with disease-specific support organizations",
    "Don't forget to care for yourself—caregiver burnout is real",
    "Ask for help; accepting support is a strength, not a weakness"
  ],
  familyTip: "You're doing the best you can with a difficult situation. That is enough."
};

// Key mapping for intake values to guidance keys
const keyMapping: Record<string, string> = {
  'cbd': 'ftd_cbd',
  'ftd_cbd': 'ftd_cbd',
  'ftd_bvftd': 'ftd_bvftd',
  'ftd_ppa': 'ftd_ppa',
  'psp': 'psp',
  'als': 'als',
  'alzheimers': 'alzheimers',
  'lewy_body': 'lewy_body',
  'parkinsons': 'parkinsons',
  'vascular_dementia': 'vascular_dementia',
  'stroke': 'stroke',
  'multiple_sclerosis': 'multiple_sclerosis',
  'huntingtons': 'huntingtons',
  'heart_failure': 'heart_failure',
  'cancer': 'cancer',
  'copd': 'copd',
  'kidney_disease': 'kidney_disease',
  'msa': 'msa',
  'dementia_other': 'dementia_other',
  'traumatic_brain_injury': 'traumatic_brain_injury',
  'spinal_cord_injury': 'spinal_cord_injury',
  'frailty': 'frailty',
  'mental_health': 'mental_health',
  'developmental_disability': 'developmental_disability',
  'muscular_dystrophy': 'muscular_dystrophy',
  'diabetes_complications': 'diabetes_complications'
};

export const DiseaseGuidance = ({ conditions }: DiseaseGuidanceProps) => {
  if (!conditions || conditions.length === 0 || (conditions.length === 1 && conditions[0] === 'none')) {
    return null;
  }

  // Get guidance for selected conditions, using key mapping
  const guidanceItems = conditions
    .filter(c => c !== 'none')
    .map(c => {
      const mappedKey = keyMapping[c] || c;
      return diseaseGuidance[mappedKey] ? { condition: c, ...diseaseGuidance[mappedKey] } : null;
    })
    .filter(Boolean) as Array<{ condition: string } & typeof diseaseGuidance[string]>;

  // If no specific guidance available, show default
  if (guidanceItems.length === 0) {
    const selectedConditions = conditions.filter(c => c !== 'none');
    if (selectedConditions.length === 0) return null;
    
    // Get labels for the selected conditions
    const conditionLabels = selectedConditions
      .map(c => COMMON_DIAGNOSES.find(d => d.value === c)?.label || c)
      .join(', ');

    return (
      <Card className="p-6 mb-8 bg-gradient-to-br from-purple-50 to-rose-50 border-purple-200 shadow-soft">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
            <Heart className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-xl font-semibold mb-3 text-purple-900">
              Support for Your Caregiving Journey
            </h2>
            <p className="text-purple-800 mb-4">
              {conditionLabels && <span className="font-medium">Caring for someone with {conditionLabels}: </span>}
              {defaultGuidance.message}
            </p>
            
            <div className="bg-white/60 rounded-lg p-4 mb-4">
              <h3 className="font-medium text-purple-900 mb-2">General Care Considerations</h3>
              <ul className="space-y-2">
                {defaultGuidance.careConsiderations.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-purple-700">
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-purple-100 rounded-lg p-3">
              <p className="text-sm text-purple-800 italic">
                <span className="font-medium">A word for caregivers:</span> {defaultGuidance.familyTip}
              </p>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6 mb-8">
      {guidanceItems.map(({ condition, title, message, symptoms, ltcNeeds, duration, careConsiderations, supportResources, familyTip }) => (
        <Card key={condition} className="p-6 bg-gradient-to-br from-purple-50 to-rose-50 border-purple-200 shadow-soft">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <Brain className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h2 className="font-heading text-xl font-semibold mb-3 text-purple-900">
                Understanding {title}
              </h2>
              <p className="text-purple-800 mb-4">{message}</p>
              
              {/* Disease Duration */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <h3 className="font-medium text-amber-900 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Disease Duration & Prognosis
                </h3>
                <p className="text-sm text-amber-800">{duration}</p>
              </div>

              {/* Common Symptoms */}
              <div className="bg-white/60 rounded-lg p-4 mb-4">
                <h3 className="font-medium text-purple-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Common Symptoms
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {symptoms.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-purple-700">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Long-Term Care Needs */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h3 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Long-Term Care Needs
                </h3>
                <ul className="space-y-2">
                  {ltcNeeds.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-blue-800">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white/60 rounded-lg p-4 mb-4">
                <h3 className="font-medium text-purple-900 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Care Considerations
                </h3>
                <ul className="space-y-2">
                  {careConsiderations.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-purple-700">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              {supportResources.length > 0 && (
                <div className="bg-white/60 rounded-lg p-4 mb-4">
                  <h3 className="font-medium text-purple-900 mb-2">Support Resources</h3>
                  <div className="space-y-2">
                    {supportResources.map((resource, index) => (
                      <div key={index} className="flex items-center gap-3 text-sm">
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-700 hover:text-purple-900 font-medium flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {resource.name}
                        </a>
                        {resource.phone && (
                          <span className="text-purple-600 flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {resource.phone}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="bg-purple-100 rounded-lg p-3">
                <p className="text-sm text-purple-800 italic">
                  <span className="font-medium">A word for caregivers:</span> {familyTip}
                </p>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
