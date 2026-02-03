import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { DisclaimerCard } from "@/components/DisclaimerCard";
import { HeroButton, SecondaryButton, RadioCard, BackButton } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronRight, MapPin, Heart, Users, DollarSign, Home, CheckCircle, Edit2, Clock, Calendar, Info } from "lucide-react";
import { IntakePayload } from "@/types/schemas";
import { FORM_STEPS, INCOME_BUCKETS, ASSET_BUCKETS, CARE_LEVELS, CORE_ADLS } from "@/lib/settings";
import { COMMON_DIAGNOSES } from "@/types/enhanced";
import { evaluateEligibility } from "@/lib/api";
import { t } from "@/lib/i18n";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { supabase } from "@/integrations/supabase/client";
import { WhyThisMatters, EmotionalSupport } from "@/components/WhyThisMatters";
import { DiseaseInfoCard } from "@/components/DiseaseInfoCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const FORM_STORAGE_KEY = 'ltss-form-data';

// Medicaid LTSS Info Popover Component
const MedicaidLTSSInfoPopover = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          aria-label="Learn about Medicaid LTSS"
        >
          <Info className="w-3 h-3 text-primary" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Medicaid Long-Term Supports & Services (LTSS)
          </DialogTitle>
          <DialogDescription>
            Understanding the difference between regular Medicaid and Medicaid LTSS
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div className="p-3 bg-muted/30 rounded-lg">
            <p className="font-medium text-sm mb-1">Regular Medicaid</p>
            <p className="text-xs text-muted-foreground">
              Covers doctor visits, hospital stays, prescriptions, and other basic medical care. Many people qualify based on income alone.
            </p>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
            <p className="font-medium text-sm mb-1 text-primary">Medicaid LTSS (Long-Term Supports & Services)</p>
            <p className="text-xs text-muted-foreground">
              A special Medicaid program that pays for ongoing daily care needs like nursing home care, home health aides, adult day programs, and assisted living. Has stricter financial and care need requirements than regular Medicaid.
            </p>
          </div>
          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-xs text-amber-800">
              <strong>Key difference:</strong> Someone may have regular Medicaid but still need to apply separately for LTSS to get help paying for long-term care.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ADL Info Popover Component
const ADLInfoPopover = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          aria-label="Learn about Activities of Daily Living"
        >
          <Info className="w-3 h-3 text-primary" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Activities of Daily Living (ADLs)
          </DialogTitle>
          <DialogDescription>
            Medicaid eligibility for long-term care often requires needing help with at least 2 of these 6 core activities.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-4">
          {CORE_ADLS.map((adl) => (
            <div key={adl.name} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold text-primary">{adl.name.charAt(0)}</span>
              </div>
              <div>
                <p className="font-medium text-sm">{adl.name}</p>
                <p className="text-xs text-muted-foreground">{adl.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
          <p className="text-xs text-amber-800">
            <strong>Note:</strong> If the person doesn't need help with any of these activities, select "No Support Needed" above. They may still qualify for other programs.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// US States list
const US_STATES = [
  { value: "AL", label: "Alabama" }, { value: "AK", label: "Alaska" }, { value: "AZ", label: "Arizona" },
  { value: "AR", label: "Arkansas" }, { value: "CA", label: "California" }, { value: "CO", label: "Colorado" },
  { value: "CT", label: "Connecticut" }, { value: "DE", label: "Delaware" }, { value: "DC", label: "District of Columbia" },
  { value: "FL", label: "Florida" }, { value: "GA", label: "Georgia" }, { value: "HI", label: "Hawaii" },
  { value: "ID", label: "Idaho" }, { value: "IL", label: "Illinois" }, { value: "IN", label: "Indiana" },
  { value: "IA", label: "Iowa" }, { value: "KS", label: "Kansas" }, { value: "KY", label: "Kentucky" },
  { value: "LA", label: "Louisiana" }, { value: "ME", label: "Maine" }, { value: "MD", label: "Maryland" },
  { value: "MA", label: "Massachusetts" }, { value: "MI", label: "Michigan" }, { value: "MN", label: "Minnesota" },
  { value: "MS", label: "Mississippi" }, { value: "MO", label: "Missouri" }, { value: "MT", label: "Montana" },
  { value: "NE", label: "Nebraska" }, { value: "NV", label: "Nevada" }, { value: "NH", label: "New Hampshire" },
  { value: "NJ", label: "New Jersey" }, { value: "NM", label: "New Mexico" }, { value: "NY", label: "New York" },
  { value: "NC", label: "North Carolina" }, { value: "ND", label: "North Dakota" }, { value: "OH", label: "Ohio" },
  { value: "OK", label: "Oklahoma" }, { value: "OR", label: "Oregon" }, { value: "PA", label: "Pennsylvania" },
  { value: "RI", label: "Rhode Island" }, { value: "SC", label: "South Carolina" }, { value: "SD", label: "South Dakota" },
  { value: "TN", label: "Tennessee" }, { value: "TX", label: "Texas" }, { value: "UT", label: "Utah" },
  { value: "VT", label: "Vermont" }, { value: "VA", label: "Virginia" }, { value: "WA", label: "Washington" },
  { value: "WV", label: "West Virginia" }, { value: "WI", label: "Wisconsin" }, { value: "WY", label: "Wyoming" }
];

const getStepIndexFromParam = (stepParam: string | undefined): number => {
  if (!stepParam) return 0;
  const stepNum = parseInt(stepParam.replace('step-', ''), 10);
  if (isNaN(stepNum) || stepNum < 1 || stepNum > FORM_STEPS.length) return 0;
  return stepNum - 1;
};

const Start = () => {
  const navigate = useNavigate();
  const { step: stepParam } = useParams();
  const [formData, setFormData] = useState<Partial<IntakePayload>>(() => {
    const saved = localStorage.getItem(FORM_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {};
      }
    }
    return {};
  });
  const [showValidation, setShowValidation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentStep = getStepIndexFromParam(stepParam);

  useEffect(() => {
    if (!stepParam) {
      navigate('/start/step-1', { replace: true });
    }
  }, [stepParam, navigate]);

  useEffect(() => {
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (updates: Partial<IntakePayload>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const navigateToStep = (stepIndex: number) => {
    navigate(`/start/step-${stepIndex + 1}`);
    // Scroll to top of form when navigating - use instant for mobile reliability
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 0);
  };

  const nextStep = () => {
    if (!canProceed()) {
      setShowValidation(true);
      return;
    }
    
    setShowValidation(false);
    
    if (currentStep < FORM_STEPS.length - 1) {
      navigateToStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    setShowValidation(false);
    if (currentStep > 0) {
      navigateToStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Set defaults for required fields
      const submissionData: IntakePayload = {
        state: formData.state || '',
        zip: formData.zip || '',
        age: formData.age,
        primary_diagnosis: formData.primary_diagnosis,
        conditions_selected: formData.conditions_selected || [],
        medicaid_status: formData.medicaid_status || 'unknown',
        receiving_care: formData.receiving_care || 'none',
        need_level: formData.need_level || 'medium',
        cognitive_impairment: formData.cognitive_impairment ?? false,
        marital_status: formData.marital_status || 'single',
        homeowner: formData.homeowner ?? false,
        income_bucket: formData.income_bucket || '1-2k',
        assets_bucket: formData.assets_bucket || '2-10k',
        setting: formData.receiving_care === 'facility' ? 'nursing_facility' : 
                 formData.receiving_care === 'home_care' ? 'home' : 'home',
        transfers_60mo: false,
        medicare_status: formData.medicare_status || 'unknown',
        veteran_status: formData.veteran_status || 'unknown',
        wants_enhanced_roadmap: true,
        exact_income: formData.exact_income,
        exact_assets: formData.exact_assets,
        years_since_symptoms: formData.years_since_symptoms,
        years_since_diagnosis: formData.years_since_diagnosis,
      };
      
      const result = await evaluateEligibility(submissionData);
      
      const { data: savedResult, error } = await supabase
        .from('saved_results')
        .insert([{
          intake_data: submissionData,
          evaluation_data: result
        }] as any)
        .select('id, access_token')
        .single();
      
      if (error) {
        console.error('Error saving results:', error);
        sessionStorage.setItem('ltss-evaluation', JSON.stringify(result));
        sessionStorage.setItem('ltss-intake', JSON.stringify(submissionData));
        navigate('/results');
        return;
      }
      
      // Store the access token to allow future updates to this result
      const accessToken = (savedResult as any).access_token;
      if (accessToken) {
        sessionStorage.setItem(`ltss-access-token-${savedResult.id}`, accessToken);
      }
      
      localStorage.removeItem(FORM_STORAGE_KEY);
      sessionStorage.setItem('ltss-result-id', savedResult.id);
      sessionStorage.setItem('ltss-evaluation', JSON.stringify(result));
      sessionStorage.setItem('ltss-intake', JSON.stringify(submissionData));
      navigate(`/results/${savedResult.id}`);
      // Scroll to top of results page - use instant for mobile reliability
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 0);
    } catch (error) {
      console.error('Evaluation failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentStep + 1) / FORM_STEPS.length) * 100;
  const step = FORM_STEPS[currentStep];

  const renderStep = () => {
    switch (step.id) {
      case "basic-info":
        return <BasicInfoStep formData={formData} updateFormData={updateFormData} />;
      case "current-situation":
        return <CurrentSituationStep formData={formData} updateFormData={updateFormData} />;
      case "family-finances":
        return <FamilyFinancesStep formData={formData} updateFormData={updateFormData} />;
      case "review":
        return <ReviewStep formData={formData} updateFormData={updateFormData} onEditStep={navigateToStep} />;
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step.id) {
      case "basic-info":
        return formData.state;
      case "current-situation":
        return formData.need_level && formData.cognitive_impairment !== undefined;
      case "family-finances":
        return formData.marital_status && formData.homeowner !== undefined && 
               (formData.income_bucket || formData.exact_income) && 
               (formData.assets_bucket || formData.exact_assets);
      case "review":
        return true;
      default:
        return false;
    }
  };

  return (
    <Layout showBackButton backTo="/">
      <div className="w-full max-w-5xl mx-auto px-4 lg:px-8">
        {/* Disclaimer on first step */}
        {currentStep === 0 && (
          <div className="mb-6">
            <DisclaimerCard />
          </div>
        )}
        
        {/* Progress Header */}
        <Card className="p-4 sm:p-6 mb-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Takes just 1 minute</span>
            </div>
            <span className="text-sm font-medium text-primary">
              Step {currentStep + 1} of {FORM_STEPS.length}
            </span>
          </div>
          <Progress value={progress} className="h-2 mb-4" />
          
          <h1 className="font-heading text-xl sm:text-2xl font-bold mb-1">
            {t(`form.step.${step.id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}.title`) || step.title}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {t(`form.step.${step.id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}.description`) || step.description}
          </p>
        </Card>

        {/* Step Content */}
        <Card className="p-4 sm:p-8 mb-6 shadow-soft">
          {currentStep === 0 && <EmotionalSupport />}
          {renderStep()}
          
          {showValidation && !canProceed() && (
            <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800">
                {t('form.validation.required')}
              </p>
            </div>
          )}
        </Card>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 mb-8">
          <div>
            {currentStep > 0 && (
              <BackButton onClick={prevStep} className="w-full sm:w-auto" size="lg">
                {t('form.nav.previous')}
              </BackButton>
            )}
          </div>
          
          <HeroButton
            onClick={nextStep}
            className="gap-2 w-full sm:w-auto"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Creating your plan...'
            ) : currentStep < FORM_STEPS.length - 1 ? (
              <>
                {t('form.nav.next')}
                <ChevronRight className="w-4 h-4" />
              </>
            ) : (
              t('form.nav.getGuidance')
            )}
          </HeroButton>
        </div>
      </div>
    </Layout>
  );
};

interface StepProps {
  formData: Partial<IntakePayload>;
  updateFormData: (updates: Partial<IntakePayload>) => void;
}

interface ReviewStepProps extends StepProps {
  onEditStep: (step: number) => void;
}

// ========== STEP 1: Basic Information ==========
const BasicInfoStep = ({ formData, updateFormData }: StepProps) => {
  const MAX_CONDITIONS = 4;
  const selectedConditions = formData.conditions_selected || [];
  
  // Check if "not_sure" or "none" is selected (exclusive options)
  const hasExclusiveOption = selectedConditions.includes('not_sure') || selectedConditions.includes('none');
  
  const toggleCondition = (value: string) => {
    // Handle exclusive options (none, not_sure)
    if (value === 'not_sure' || value === 'none') {
      if (selectedConditions.includes(value)) {
        // Deselect exclusive option
        updateFormData({ 
          conditions_selected: [],
          primary_diagnosis: undefined
        });
      } else {
        // Select exclusive option - clears all others
        updateFormData({ 
          conditions_selected: [value],
          primary_diagnosis: value
        });
      }
      return;
    }
    
    // Regular condition toggle
    if (hasExclusiveOption) {
      // Clear exclusive option and start fresh
      updateFormData({ 
        conditions_selected: [value],
        primary_diagnosis: value
      });
      return;
    }
    
    if (selectedConditions.includes(value)) {
      // Remove condition
      const updated = selectedConditions.filter(c => c !== value);
      updateFormData({ 
        conditions_selected: updated,
        primary_diagnosis: updated[0] || undefined
      });
    } else {
      // Add condition (respect max)
      if (selectedConditions.length >= MAX_CONDITIONS) {
        return; // Don't add if at max
      }
      const updated = [...selectedConditions, value];
      updateFormData({ 
        conditions_selected: updated,
        primary_diagnosis: updated[0]
      });
    }
  };
  
  // Group diagnoses by category for organized display
  const diagnosisCategories = [
    {
      title: "Dementia & Cognitive",
      options: [
        { value: "alzheimers", label: "Alzheimer's Disease" },
        { value: "ftd_bvftd", label: "Frontotemporal Dementia (bvFTD)" },
        { value: "ftd_ppa", label: "Primary Progressive Aphasia (PPA)" },
        { value: "psp", label: "Progressive Supranuclear Palsy (PSP)" },
        { value: "cbd", label: "Corticobasal Degeneration (CBD)" },
        { value: "vascular_dementia", label: "Vascular Dementia" },
        { value: "lewy_body", label: "Lewy Body Dementia (LBD)" },
        { value: "dementia_other", label: "Other Dementia" },
      ]
    },
    {
      title: "Movement & Neurological",
      options: [
        { value: "parkinsons", label: "Parkinson's Disease" },
        { value: "msa", label: "Multiple System Atrophy (MSA)" },
        { value: "huntingtons", label: "Huntington's Disease" },
        { value: "als", label: "ALS (Lou Gehrig's Disease)" },
        { value: "stroke", label: "Stroke/CVA" },
        { value: "traumatic_brain_injury", label: "Traumatic Brain Injury" },
        { value: "multiple_sclerosis", label: "Multiple Sclerosis" },
      ]
    },
    {
      title: "Physical & Chronic",
      options: [
        { value: "spinal_cord_injury", label: "Spinal Cord Injury" },
        { value: "muscular_dystrophy", label: "Muscular Dystrophy" },
        { value: "heart_failure", label: "Congestive Heart Failure" },
        { value: "heart_disease", label: "Heart Disease" },
        { value: "copd", label: "COPD/Lung Disease" },
        { value: "diabetes_complications", label: "Diabetes with Complications" },
        { value: "kidney_disease", label: "Kidney Disease" },
        { value: "cancer", label: "Cancer" },
      ]
    },
    {
      title: "Other",
      options: [
        { value: "frailty", label: "Age-related frailty" },
        { value: "mental_health", label: "Mental Health Condition" },
        { value: "developmental_disability", label: "Developmental Disability" },
        { value: "other", label: "Other condition" },
      ]
    }
  ];

  const exclusiveOptions = [
    { value: "none", label: "No specific diagnosis" },
    { value: "not_sure", label: "Not sure / Prefer not to say" },
  ];

  const hasValidConditions = selectedConditions.length > 0 && !hasExclusiveOption;
  const atMaxSelections = selectedConditions.length >= MAX_CONDITIONS && !hasExclusiveOption;

  return (
    <div className="space-y-8">
      {/* Age */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-primary" />
            <Label className="text-base font-medium">
              What is the age of the person needing care?
            </Label>
          </div>
          <Input
            type="number"
            min="0"
            max="120"
            placeholder="e.g., 78"
            value={formData.age || ""}
            onChange={(e) => updateFormData({ age: parseInt(e.target.value) || undefined })}
            className="max-w-[200px]"
          />
        </div>

        {/* State */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-primary" />
            <Label className="text-base font-medium">
              What state do they live in? <span className="text-destructive">*</span>
            </Label>
          </div>
          <select
            className="w-full max-w-[300px] px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
            value={formData.state || ""}
            onChange={(e) => updateFormData({ state: e.target.value })}
          >
            <option value="">Select a state</option>
            {US_STATES.map((state) => (
              <option key={state.value} value={state.value}>{state.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Diagnosis - Multi-select */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <Label className="text-base font-medium">
              Which conditions are affecting their care?
            </Label>
          </div>
          <span className={`text-sm font-medium px-2 py-1 rounded ${
            atMaxSelections 
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' 
              : 'bg-muted text-muted-foreground'
          }`}>
            {selectedConditions.length}/{MAX_CONDITIONS} selected
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Select up to {MAX_CONDITIONS}. Choose the conditions that most affect day-to-day care or supervision.
        </p>
        
        {/* Max selection warning */}
        {atMaxSelections && (
          <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <p className="text-sm text-amber-800 dark:text-amber-300">
              <strong>Maximum reached:</strong> You can select up to {MAX_CONDITIONS} conditions. If more apply, choose the ones most affecting daily care.
            </p>
          </div>
        )}
        
        {/* Regular conditions by category */}
        {diagnosisCategories.map((category) => (
          <div key={category.title} className="mb-4">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">{category.title}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {category.options.map((option) => {
                const isSelected = selectedConditions.includes(option.value);
                const isDisabled = atMaxSelections && !isSelected;
                
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => toggleCondition(option.value)}
                    className={`relative text-left text-sm py-2 px-3 rounded-lg border transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/10 text-foreground ring-2 ring-primary/20'
                        : isDisabled
                        ? 'border-border bg-muted/50 text-muted-foreground cursor-not-allowed opacity-60'
                        : 'border-border hover:border-primary/50 hover:bg-muted/50 text-foreground cursor-pointer'
                    }`}
                  >
                    <span className="block pr-6 leading-tight">{option.label}</span>
                    {isSelected && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-primary-foreground" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        
        {/* Exclusive options - separated */}
        <div className="mt-6 pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-muted-foreground mb-2">Or select if none apply</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-md">
            {exclusiveOptions.map((option) => {
              const isSelected = selectedConditions.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleCondition(option.value)}
                  className={`relative text-left text-sm py-2 px-3 rounded-lg border transition-all ${
                    isSelected
                      ? 'border-secondary bg-secondary/10 text-foreground ring-2 ring-secondary/20'
                      : 'border-border hover:border-secondary/50 hover:bg-muted/50 text-foreground cursor-pointer'
                  }`}
                >
                  <span className="block pr-6 leading-tight">{option.label}</span>
                  {isSelected && (
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 bg-secondary rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-secondary-foreground" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Disease Info Card - shown when conditions are selected */}
        {hasValidConditions && (
          <div className="mt-6 space-y-4">
            {/* Show info cards for up to first 2 conditions */}
            <div className="space-y-3">
              {selectedConditions.slice(0, 2).map((conditionValue) => (
                <DiseaseInfoCard key={conditionValue} diagnosisValue={conditionValue} />
              ))}
              {selectedConditions.length > 2 && (
                <p className="text-xs text-muted-foreground italic">
                  + {selectedConditions.length - 2} more condition{selectedConditions.length > 3 ? 's' : ''} selected. Full details shown in your results.
                </p>
              )}
            </div>
            
            {/* Years since symptoms - for timeline estimation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg border border-border">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-secondary" />
                  <Label htmlFor="years_symptoms" className="text-sm font-medium">
                    How long ago did you first notice changes?
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  For the primary condition (optional)
                </p>
                <Input
                  id="years_symptoms"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 3"
                  value={formData.years_since_symptoms || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateFormData({ 
                      years_since_symptoms: val === "" ? undefined : parseInt(val) 
                    });
                  }}
                  className="max-w-[120px]"
                />
                <span className="text-xs text-muted-foreground ml-2">years</span>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-secondary" />
                  <Label htmlFor="years_diagnosis" className="text-sm font-medium">
                    Years since official diagnosis
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  If they have a formal diagnosis (optional)
                </p>
                <Input
                  id="years_diagnosis"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 1"
                  value={formData.years_since_diagnosis ?? ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateFormData({ 
                      years_since_diagnosis: val === "" ? undefined : parseInt(val) 
                    });
                  }}
                  className="max-w-[120px]"
                />
                <span className="text-xs text-muted-foreground ml-2">years</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ========== STEP 2: Current Situation ==========
const CurrentSituationStep = ({ formData, updateFormData }: StepProps) => {
  return (
    <div className="space-y-8">
      {/* Medicaid LTSS Status */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Label className="text-base font-medium">
            Have they applied for or are currently on Medicaid Long-Term Supports & Services (LTSS)?
          </Label>
          <MedicaidLTSSInfoPopover />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { value: "not_applied", label: "Not yet applied for LTSS" },
            { value: "applied", label: "Applied for LTSS, waiting for decision" },
            { value: "currently_on", label: "Currently receiving Medicaid LTSS" },
            { value: "unknown", label: "Not sure" },
          ].map((option) => (
            <RadioCard
              key={option.value}
              selected={formData.medicaid_status === option.value}
              onClick={() => updateFormData({ medicaid_status: option.value as any })}
            >
              {option.label}
            </RadioCard>
          ))}
        </div>
      </div>

      {/* Currently Receiving Care */}
      <div>
        <Label className="text-base font-medium mb-3 block">
          Are they currently receiving any paid care?
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { value: "none", label: "Family caregivers only / No paid care", description: "Family provides all care or no care needed yet" },
            { value: "home_care", label: "Paid home care", description: "Aides or nurses visit the home" },
            { value: "adult_day", label: "Adult day care program", description: "Attends a structured day program" },
            { value: "facility", label: "In a facility", description: "Nursing home, assisted living, or memory care" },
          ].map((option) => (
            <RadioCard
              key={option.value}
              selected={formData.receiving_care === option.value}
              onClick={() => updateFormData({ receiving_care: option.value as any })}
              description={option.description}
            >
              {option.label}
            </RadioCard>
          ))}
        </div>
      </div>

      {/* Care Needs Level */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Label className="text-base font-medium">
            Do they need daily help with tasks or supervision for safety? <span className="text-destructive">*</span>
          </Label>
          <ADLInfoPopover />
        </div>
        <div className="space-y-3">
          {CARE_LEVELS.map((level) => (
            <RadioCard
              key={level.value}
              selected={formData.need_level === level.value}
              onClick={() => updateFormData({ need_level: level.value as any })}
              description={level.description}
            >
              {level.label}
            </RadioCard>
          ))}
        </div>
      </div>

      {/* Cognitive Impairment */}
      <div>
        <Label className="text-base font-medium mb-3 block">
          Do they have memory or thinking problems that require supervision? <span className="text-destructive">*</span>
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { value: false, label: "No significant cognitive issues", description: "Can make decisions and manage daily activities" },
            { value: true, label: "Yes, has memory or cognitive issues", description: "Needs supervision for safety or decision-making" },
          ].map((option) => (
            <RadioCard
              key={String(option.value)}
              selected={formData.cognitive_impairment === option.value}
              onClick={() => updateFormData({ cognitive_impairment: option.value })}
              description={option.description}
            >
              {option.label}
            </RadioCard>
          ))}
        </div>
      </div>

      {/* Medicare Status - for GUIDE program eligibility */}
      <div>
        <Label className="text-base font-medium mb-3 block">
          Are they currently on Medicare?
        </Label>
        <p className="text-sm text-muted-foreground mb-3">
          This helps us identify additional programs like the GUIDE dementia care program.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "yes", label: "Yes, on Medicare", description: "Enrolled in Medicare Part A and/or B" },
            { value: "no", label: "No, not on Medicare", description: "Not yet eligible or enrolled" },
            { value: "unknown", label: "Not sure", description: "Need to verify" },
          ].map((option) => (
            <RadioCard
              key={option.value}
              selected={formData.medicare_status === option.value}
              onClick={() => updateFormData({ medicare_status: option.value as any })}
              description={option.description}
            >
              {option.label}
            </RadioCard>
          ))}
        </div>
      </div>

      {/* Veteran Status - for VA benefits eligibility */}
      <div>
        <Label className="text-base font-medium mb-3 block">
          Is the person needing care a veteran, or the spouse of a veteran?
        </Label>
        <p className="text-sm text-muted-foreground mb-3">
          Veterans and their spouses may qualify for VA long-term care benefits like Aid & Attendance.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "yes", label: "Yes", description: "Veteran or spouse of a veteran" },
            { value: "no", label: "No", description: "Not a veteran or veteran's spouse" },
            { value: "unknown", label: "Not sure", description: "Need to verify" },
          ].map((option) => (
            <RadioCard
              key={option.value}
              selected={formData.veteran_status === option.value}
              onClick={() => updateFormData({ veteran_status: option.value as any })}
              description={option.description}
            >
              {option.label}
            </RadioCard>
          ))}
        </div>
      </div>
    </div>
  );
};

// ========== STEP 3: Family & Finances ==========
const FamilyFinancesStep = ({ formData, updateFormData }: StepProps) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Marital Status */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-primary" />
            <Label className="text-base font-medium">
              Are they married or have a spouse at home? <span className="text-destructive">*</span>
            </Label>
          </div>
          <div className="space-y-3">
            {[
              { value: "married_community_spouse", label: "Married with spouse at home", description: "Spouse will remain in the community" },
              { value: "single", label: "Single, widowed, or divorced", description: "No spouse at home" },
            ].map((option) => (
              <RadioCard
                key={option.value}
                selected={formData.marital_status === option.value}
                onClick={() => updateFormData({ marital_status: option.value as any })}
                description={option.description}
              >
                {option.label}
              </RadioCard>
            ))}
          </div>
        </div>

        {/* Homeowner */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Home className="w-5 h-5 text-primary" />
            <Label className="text-base font-medium">
              Do they own a home? <span className="text-destructive">*</span>
            </Label>
          </div>
          <div className="space-y-3">
            {[
              { value: true, label: "Yes, own a home", description: "Primary residence is owned" },
              { value: false, label: "No, rent or live with family", description: "Do not own the residence" },
            ].map((option) => (
              <RadioCard
                key={String(option.value)}
                selected={formData.homeowner === option.value}
                onClick={() => updateFormData({ homeowner: option.value })}
                description={option.description}
              >
                {option.label}
              </RadioCard>
            ))}
          </div>

          {/* Home Value & Mortgage (conditional) */}
          {formData.homeowner && (
            <div className="mt-4 p-4 bg-muted/30 rounded-lg space-y-4">
              <p className="text-sm text-muted-foreground">
                Home equity information helps us provide accurate asset protection guidance.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm mb-2 block">Estimated home value</Label>
                  <div className="flex items-center">
                    <span className="text-muted-foreground mr-2">$</span>
                    <Input
                      type="number"
                      min="0"
                      placeholder="e.g., 350,000"
                      value={formData.home_value || ""}
                      onChange={(e) => updateFormData({ home_value: parseInt(e.target.value) || undefined })}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-sm mb-2 block">Mortgage balance remaining</Label>
                  <div className="flex items-center">
                    <span className="text-muted-foreground mr-2">$</span>
                    <Input
                      type="number"
                      min="0"
                      placeholder="e.g., 125,000"
                      value={formData.mortgage_owed ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateFormData({ mortgage_owed: val === "" ? undefined : parseInt(val) });
                      }}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
              {formData.home_value && formData.mortgage_owed !== undefined && (
                <p className="text-sm font-medium text-primary">
                  Estimated home equity: ${((formData.home_value || 0) - (formData.mortgage_owed || 0)).toLocaleString()}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Income */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="w-5 h-5 text-primary" />
          <Label className="text-base font-medium">
            About how much monthly income do they receive? <span className="text-destructive">*</span>
          </Label>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Include Social Security, pension, retirement income, etc. (before taxes)
        </p>
        
        {/* Exact income input */}
        <div className="mb-4">
          <Label className="text-sm text-muted-foreground mb-2 block">
            Enter exact amount (for more accurate eligibility):
          </Label>
          <div className="flex items-center gap-2 max-w-[240px]">
            <span className="text-muted-foreground">$</span>
            <Input
              type="number"
              min="0"
              placeholder="e.g., 2,450"
              value={formData.exact_income || ""}
              onChange={(e) => {
                const value = parseInt(e.target.value) || undefined;
                updateFormData({ 
                  exact_income: value,
                  income_bucket: value ? undefined : formData.income_bucket
                });
              }}
              className="flex-1"
            />
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3">Or select a range:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {INCOME_BUCKETS.map((bucket) => (
            <button
              key={bucket.value}
              type="button"
              onClick={() => updateFormData({ 
                income_bucket: bucket.value as any,
                exact_income: undefined 
              })}
              disabled={!!formData.exact_income}
              className={`min-h-[48px] px-3 py-2 text-sm rounded-lg border-2 transition-all ${
                !formData.exact_income && formData.income_bucket === bucket.value
                  ? 'bg-secondary/10 border-secondary text-foreground font-medium shadow-soft'
                  : formData.exact_income
                  ? 'bg-muted/50 border-border opacity-50 cursor-not-allowed text-muted-foreground'
                  : 'bg-background border-border hover:border-secondary/30 hover:bg-muted/50 text-foreground'
              }`}
            >
              <span className="block leading-tight break-words">{bucket.label}</span>
            </button>
          ))}
        </div>
        {formData.exact_income && (
          <p className="text-xs text-muted-foreground mt-2 italic">
            Clear the exact amount above to select a range instead.
          </p>
        )}
      </div>

      {/* Assets */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="w-5 h-5 text-primary" />
          <Label className="text-base font-medium">
            Do they have savings or other assets? <span className="text-destructive">*</span>
          </Label>
        </div>
        <p className="text-sm text-muted-foreground mb-2">
          Include: checking, savings, investments, retirement accounts
        </p>
        <p className="text-sm text-primary font-medium mb-4">
          Exclude: primary home, one vehicle, burial plots
        </p>
        
        {/* Exact assets input */}
        <div className="mb-4">
          <Label className="text-sm text-muted-foreground mb-2 block">
            Enter exact amount (for more accurate eligibility):
          </Label>
          <div className="flex items-center gap-2 max-w-[240px]">
            <span className="text-muted-foreground">$</span>
            <Input
              type="number"
              min="0"
              placeholder="e.g., 45,000"
              value={formData.exact_assets || ""}
              onChange={(e) => {
                const value = parseInt(e.target.value) || undefined;
                updateFormData({ 
                  exact_assets: value,
                  assets_bucket: value ? undefined : formData.assets_bucket
                });
              }}
              className="flex-1"
            />
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3">Or select a range:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ASSET_BUCKETS.map((bucket) => (
            <button
              key={bucket.value}
              type="button"
              onClick={() => updateFormData({ 
                assets_bucket: bucket.value as any,
                exact_assets: undefined 
              })}
              disabled={!!formData.exact_assets}
              className={`min-h-[48px] px-3 py-2 text-sm rounded-lg border-2 transition-all ${
                !formData.exact_assets && formData.assets_bucket === bucket.value
                  ? 'bg-secondary/10 border-secondary text-foreground font-medium shadow-soft'
                  : formData.exact_assets
                  ? 'bg-muted/50 border-border opacity-50 cursor-not-allowed text-muted-foreground'
                  : 'bg-background border-border hover:border-secondary/30 hover:bg-muted/50 text-foreground'
              }`}
            >
              <span className="block leading-tight break-words">{bucket.label}</span>
            </button>
          ))}
        </div>
        {formData.exact_assets && (
          <p className="text-xs text-muted-foreground mt-2 italic">
            Clear the exact amount above to select a range instead.
          </p>
        )}
      </div>

      {/* Asset Transfers - Optional */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="w-5 h-5 text-amber-500" />
          <Label className="text-base font-medium">
            Have you transferred or gifted any assets in the past 5 years?
          </Label>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">Optional</span>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          For example, real estate, large financial gifts, or assets moved to a trust. This helps us flag potential lookback considerations.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: 'no' as const, label: "No", description: "No transfers or gifts in past 5 years" },
            { value: 'yes' as const, label: "Yes", description: "Made transfers or large gifts" },
            { value: 'not_sure' as const, label: "Not Sure", description: "Need to review records" },
          ].map((option) => (
            <RadioCard
              key={option.value}
              selected={formData.asset_transfers_5yr === option.value}
              onClick={() => updateFormData({ asset_transfers_5yr: option.value })}
              description={option.description}
            >
              {option.label}
            </RadioCard>
          ))}
        </div>
      </div>
    </div>
  );
};

// ========== STEP 4: Review ==========
const ReviewStep = ({ formData, onEditStep }: ReviewStepProps) => {
  const getStateName = (code: string) => {
    const state = US_STATES.find(s => s.value === code);
    return state?.label || code;
  };

  const getDiagnosisLabel = (value: string) => {
    const labels: Record<string, string> = {
      alzheimers: "Alzheimer's Disease",
      ftd_bvftd: "Frontotemporal Dementia (bvFTD)",
      ftd_ppa: "Primary Progressive Aphasia (PPA)",
      psp: "Progressive Supranuclear Palsy (PSP)",
      cbd: "Corticobasal Degeneration (CBD)",
      vascular_dementia: "Vascular Dementia",
      lewy_body: "Lewy Body Dementia (LBD)",
      dementia_other: "Other Dementia",
      parkinsons: "Parkinson's Disease",
      msa: "Multiple System Atrophy (MSA)",
      huntingtons: "Huntington's Disease",
      als: "ALS (Lou Gehrig's Disease)",
      stroke: "Stroke/CVA",
      traumatic_brain_injury: "Traumatic Brain Injury",
      multiple_sclerosis: "Multiple Sclerosis",
      spinal_cord_injury: "Spinal Cord Injury",
      muscular_dystrophy: "Muscular Dystrophy",
      heart_failure: "Congestive Heart Failure",
      copd: "COPD/Lung Disease",
      diabetes_complications: "Diabetes with Complications",
      kidney_disease: "Kidney Disease",
      cancer: "Cancer",
      frailty: "Age-related frailty",
      mental_health: "Mental Health Condition",
      developmental_disability: "Developmental Disability",
      other: "Other condition",
      none: "No specific diagnosis",
    };
    return labels[value] || value;
  };

  const getCareLabel = (value: string) => {
    const labels: Record<string, string> = {
      none: "Family caregivers only / No paid care",
      home_care: "Paid home care",
      adult_day: "Adult day care program",
      facility: "In a facility",
    };
    return labels[value] || value;
  };

  const getMedicaidLabel = (value: string) => {
    const labels: Record<string, string> = {
      not_applied: "Not yet applied",
      applied: "Applied, waiting",
      currently_on: "Currently on Medicaid",
      unknown: "Not sure",
    };
    return labels[value] || value;
  };

  const getNeedLabel = (value: string) => {
    const level = CARE_LEVELS.find(l => l.value === value);
    return level?.label || value;
  };

  const getIncomeDisplay = () => {
    if (formData.exact_income) {
      return `$${formData.exact_income.toLocaleString()}/month`;
    }
    if (formData.income_bucket) {
      const bucket = INCOME_BUCKETS.find(b => b.value === formData.income_bucket);
      return bucket?.label || formData.income_bucket;
    }
    return '';
  };

  const getAssetsDisplay = () => {
    if (formData.exact_assets) {
      return `$${formData.exact_assets.toLocaleString()}`;
    }
    if (formData.assets_bucket) {
      const bucket = ASSET_BUCKETS.find(b => b.value === formData.assets_bucket);
      return bucket?.label || formData.assets_bucket;
    }
    return '';
  };

  const ReviewItem = ({ label, value, stepIndex }: { label: string; value: string; stepIndex: number }) => (
    <div className="flex items-start justify-between py-3 border-b border-border last:border-0">
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium">{value || <span className="text-muted-foreground italic">Not provided</span>}</p>
      </div>
      <button
        onClick={() => onEditStep(stepIndex)}
        className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors ml-4"
      >
        <Edit2 className="w-4 h-4" />
        Edit
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <CheckCircle className="w-6 h-6 text-green-600" />
        <div>
          <h2 className="font-semibold text-lg">Review Your Information</h2>
          <p className="text-sm text-muted-foreground">
            Please confirm your answers before getting your personalized plan.
          </p>
        </div>
      </div>

      {/* Section 1: Basic Info */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-2">
          Basic Information
        </h3>
        <ReviewItem 
          label="Age" 
          value={formData.age ? `${formData.age} years old` : ''} 
          stepIndex={0} 
        />
        <ReviewItem 
          label="State" 
          value={formData.state ? getStateName(formData.state) : ''} 
          stepIndex={0} 
        />
        <ReviewItem 
          label="Diagnosis/Condition" 
          value={formData.primary_diagnosis ? getDiagnosisLabel(formData.primary_diagnosis) : ''} 
          stepIndex={0} 
        />
      </div>

      {/* Section 2: Current Situation */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-2">
          Current Situation
        </h3>
        <ReviewItem 
          label="Medicaid Status" 
          value={formData.medicaid_status ? getMedicaidLabel(formData.medicaid_status) : ''} 
          stepIndex={1} 
        />
        <ReviewItem 
          label="Current Care" 
          value={formData.receiving_care ? getCareLabel(formData.receiving_care) : ''} 
          stepIndex={1} 
        />
        <ReviewItem 
          label="Level of Care Needed" 
          value={formData.need_level ? getNeedLabel(formData.need_level) : ''} 
          stepIndex={1} 
        />
        <ReviewItem 
          label="Memory/Cognitive Issues" 
          value={formData.cognitive_impairment === true ? 'Yes' : formData.cognitive_impairment === false ? 'No' : ''} 
          stepIndex={1} 
        />
        <ReviewItem 
          label="Medicare" 
          value={formData.medicare_status === 'yes' ? 'Yes, on Medicare' : 
                 formData.medicare_status === 'no' ? 'No' : 
                 formData.medicare_status === 'unknown' ? 'Not sure' : ''} 
          stepIndex={1} 
        />
        <ReviewItem 
          label="Veteran Status" 
          value={formData.veteran_status === 'yes' ? 'Yes, veteran or spouse' : 
                 formData.veteran_status === 'no' ? 'No' : 
                 formData.veteran_status === 'unknown' ? 'Not sure' : ''} 
          stepIndex={1} 
        />
      </div>

      {/* Section 3: Family & Finances */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-2">
          Family & Finances
        </h3>
        <ReviewItem 
          label="Marital Status" 
          value={formData.marital_status === 'married_community_spouse' ? 'Married with spouse at home' : 
                 formData.marital_status === 'single' ? 'Single, widowed, or divorced' : ''} 
          stepIndex={2} 
        />
        <ReviewItem 
          label="Home Ownership" 
          value={formData.homeowner === true 
            ? `Yes${formData.home_value ? ` (Value: $${formData.home_value.toLocaleString()}${formData.mortgage_owed !== undefined ? `, Mortgage: $${formData.mortgage_owed.toLocaleString()}` : ''})` : ''}`
            : formData.homeowner === false ? 'No, rents or lives with family' : ''} 
          stepIndex={2} 
        />
        <ReviewItem 
          label="Monthly Income" 
          value={getIncomeDisplay()} 
          stepIndex={2} 
        />
        <ReviewItem 
          label="Savings/Assets" 
          value={getAssetsDisplay()} 
          stepIndex={2} 
        />
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center">
        <p className="text-sm text-muted-foreground">
          Click <strong>"Get My Plan"</strong> below to receive your personalized Medicaid long-term care guidance.
        </p>
      </div>
    </div>
  );
};

export default Start;
