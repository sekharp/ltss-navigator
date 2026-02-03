import { AppSettings } from "@/types/schemas";

// LTSS Coach Feature Flags and Settings
export const settings: AppSettings = {
  SAVE_ENABLED: true,
  PDF_ENABLED: true,
  LANGUAGES: ["en", "es"], // English now, Spanish placeholders
};

// Form configuration - Simplified 4-step flow
export const FORM_STEPS = [
  {
    id: "basic-info",
    title: "Basic Information",
    description: "Tell us about the person who needs care",
    required: true,
  },
  {
    id: "current-situation",
    title: "Current Situation",
    description: "Help us understand the current care needs",
    required: true,
  },
  {
    id: "family-finances",
    title: "Family & Finances",
    description: "Information about family and financial situation",
    required: true,
  },
  {
    id: "review",
    title: "Review Your Answers",
    description: "Confirm your information before getting your plan",
    required: true,
  },
];

// Income buckets (monthly)
export const INCOME_BUCKETS = [
  { value: "<1k", label: "Less than $1,000" },
  { value: "1-2k", label: "$1,000 - $2,000" },
  { value: "2-3k", label: "$2,000 - $3,000" },
  { value: "3-4k", label: "$3,000 - $4,000" },
  { value: ">4k", label: "More than $4,000" },
];

// Asset buckets (total countable assets)
export const ASSET_BUCKETS = [
  { value: "<2k", label: "Less than $2,000" },
  { value: "2-10k", label: "$2,000 - $10,000" },
  { value: "10-50k", label: "$10,000 - $50,000" },
  { value: "50-100k", label: "$50,000 - $100,000" },
  { value: ">100k", label: "More than $100,000" },
];

// Care level descriptions
export const CARE_LEVELS = [
  {
    value: "none",
    label: "No Support Needed",
    description: "Independent with all daily living activities",
  },
  {
    value: "light",
    label: "Light Support",
    description: "Help with 1-2 activities like bathing, dressing, or meals",
  },
  {
    value: "medium", 
    label: "Moderate Support",
    description: "Help with 3-4 activities and some supervision for safety",
  },
  {
    value: "heavy",
    label: "Extensive Support", 
    description: "Help with most daily activities and continuous supervision",
  },
];

// Six Core Activities of Daily Living (ADLs)
export const CORE_ADLS = [
  {
    name: "Bathing",
    description: "Washing the body, including getting in/out of shower or tub",
  },
  {
    name: "Dressing",
    description: "Putting on and taking off clothing, including shoes",
  },
  {
    name: "Toileting",
    description: "Getting to/from the toilet, using it, and managing hygiene",
  },
  {
    name: "Transferring",
    description: "Moving between bed, chair, wheelchair, or standing",
  },
  {
    name: "Continence",
    description: "Controlling bladder and bowel functions",
  },
  {
    name: "Eating",
    description: "Getting food from plate to mouth (not meal preparation)",
  },
];