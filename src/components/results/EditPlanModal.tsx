import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioCard } from '@/components/ui/button-variants';
import { AlertTriangle, Loader2, MapPin, Home, Users, DollarSign, Heart, Sparkles } from 'lucide-react';
import { IntakePayload } from '@/types/schemas';
import { INCOME_BUCKETS, ASSET_BUCKETS, CARE_LEVELS } from '@/lib/settings';
import { t } from '@/lib/i18n';

interface EditPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  intakeData: IntakePayload;
  onSave: (updatedData: IntakePayload) => Promise<void>;
}

// US States list
const US_STATES = [
  { code: 'AL', name: 'Alabama' }, { code: 'AK', name: 'Alaska' }, { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' }, { code: 'CA', name: 'California' }, { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' }, { code: 'DE', name: 'Delaware' }, { code: 'DC', name: 'District of Columbia' },
  { code: 'FL', name: 'Florida' }, { code: 'GA', name: 'Georgia' }, { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' }, { code: 'IL', name: 'Illinois' }, { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' }, { code: 'KS', name: 'Kansas' }, { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' }, { code: 'ME', name: 'Maine' }, { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' }, { code: 'MI', name: 'Michigan' }, { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' }, { code: 'MO', name: 'Missouri' }, { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' }, { code: 'NV', name: 'Nevada' }, { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' }, { code: 'NM', name: 'New Mexico' }, { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' }, { code: 'ND', name: 'North Dakota' }, { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' }, { code: 'OR', name: 'Oregon' }, { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' }, { code: 'SC', name: 'South Carolina' }, { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' }, { code: 'TX', name: 'Texas' }, { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' }, { code: 'VA', name: 'Virginia' }, { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' }, { code: 'WI', name: 'Wisconsin' }, { code: 'WY', name: 'Wyoming' },
];

const DIAGNOSIS_OPTIONS = [
  { value: "alzheimers", label: "Alzheimer's Disease", category: "cognitive" },
  { value: "ftd_bvftd", label: "Frontotemporal Dementia (bvFTD)", category: "cognitive" },
  { value: "ftd_ppa", label: "Primary Progressive Aphasia (PPA)", category: "cognitive" },
  { value: "psp", label: "Progressive Supranuclear Palsy (PSP)", category: "cognitive" },
  { value: "cbd", label: "Corticobasal Degeneration (CBD)", category: "cognitive" },
  { value: "vascular_dementia", label: "Vascular Dementia", category: "cognitive" },
  { value: "lewy_body", label: "Lewy Body Dementia (LBD)", category: "cognitive" },
  { value: "dementia_other", label: "Other Dementia", category: "cognitive" },
  { value: "parkinsons", label: "Parkinson's Disease", category: "neurological" },
  { value: "msa", label: "Multiple System Atrophy (MSA)", category: "neurological" },
  { value: "huntingtons", label: "Huntington's Disease", category: "neurological" },
  { value: "als", label: "ALS (Lou Gehrig's Disease)", category: "neurological" },
  { value: "stroke", label: "Stroke/CVA", category: "neurological" },
  { value: "traumatic_brain_injury", label: "Traumatic Brain Injury", category: "neurological" },
  { value: "multiple_sclerosis", label: "Multiple Sclerosis", category: "neurological" },
  { value: "spinal_cord_injury", label: "Spinal Cord Injury", category: "mobility" },
  { value: "muscular_dystrophy", label: "Muscular Dystrophy", category: "mobility" },
  { value: "heart_disease", label: "Heart Disease", category: "cardiovascular" },
  { value: "copd", label: "COPD/Lung Disease", category: "respiratory" },
  { value: "diabetes_complications", label: "Diabetes with Complications", category: "chronic" },
  { value: "kidney_disease", label: "Kidney Disease", category: "chronic" },
  { value: "cancer", label: "Cancer", category: "chronic" },
  { value: "frailty", label: "Age-related frailty", category: "general" },
  { value: "mental_health", label: "Mental Health Condition", category: "mental_health" },
  { value: "developmental_disability", label: "Developmental Disability", category: "developmental" },
  { value: "other", label: "Other condition", category: "other" },
];

const EXCLUSIVE_DIAGNOSIS_OPTION = { value: "none", label: "None / Not sure / Prefer not to say" };
const MAX_CONDITIONS = 4;

const CARE_RECEIVING_OPTIONS = [
  { value: "none", label: "Family caregivers only / No paid care" },
  { value: "home_care", label: "Paid home care" },
  { value: "adult_day", label: "Adult day care program" },
  { value: "facility", label: "In a facility" },
];

export const EditPlanModal = ({ isOpen, onClose, intakeData, onSave }: EditPlanModalProps) => {
  // Initialize conditions_selected from intakeData, falling back to primary_diagnosis if needed
  const initialConditions = intakeData.conditions_selected?.length 
    ? intakeData.conditions_selected 
    : intakeData.primary_diagnosis 
      ? [intakeData.primary_diagnosis] 
      : [];
  
  const [formData, setFormData] = useState<Partial<IntakePayload>>({ ...intakeData });
  const [selectedConditions, setSelectedConditions] = useState<string[]>(initialConditions);
  const [isSaving, setIsSaving] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const updateFormData = (updates: Partial<IntakePayload>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const toggleCondition = (value: string) => {
    // Handle exclusive "none" option
    if (value === 'none') {
      setSelectedConditions(['none']);
      updateFormData({ conditions_selected: [], primary_diagnosis: 'none' });
      return;
    }

    // If currently "none" is selected, clear it and start fresh
    if (selectedConditions.includes('none')) {
      setSelectedConditions([value]);
      updateFormData({ conditions_selected: [value], primary_diagnosis: value });
      return;
    }

    // Toggle the condition
    if (selectedConditions.includes(value)) {
      const updated = selectedConditions.filter(c => c !== value);
      setSelectedConditions(updated);
      updateFormData({ conditions_selected: updated, primary_diagnosis: updated[0] || undefined });
    } else {
      // Enforce max 4 selections
      if (selectedConditions.length >= MAX_CONDITIONS) {
        return;
      }
      const updated = [...selectedConditions, value];
      setSelectedConditions(updated);
      updateFormData({ conditions_selected: updated, primary_diagnosis: updated[0] });
    }
  };

  const hasSignificantChanges = () => {
    const significantFields: (keyof IntakePayload)[] = ['state', 'income_bucket', 'assets_bucket', 'exact_income', 'exact_assets', 'marital_status', 'homeowner'];
    return significantFields.some(field => formData[field] !== intakeData[field]);
  };

  const handleSave = async () => {
    if (hasSignificantChanges() && !showConfirmation) {
      setShowConfirmation(true);
      return;
    }
    
    setIsSaving(true);
    try {
      await onSave(formData as IntakePayload);
      onClose();
    } catch (error) {
      console.error('Error saving changes:', error);
    } finally {
      setIsSaving(false);
      setShowConfirmation(false);
    }
  };

  const handleClose = () => {
    setFormData({ ...intakeData });
    setShowConfirmation(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="w-5 h-5 text-primary" />
            {t('editPlan.title')}
          </DialogTitle>
          <DialogDescription>
            {t('editPlan.subtitle')}
          </DialogDescription>
        </DialogHeader>

        {showConfirmation && (
          <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-amber-900 dark:text-amber-100 text-sm">
                {t('editPlan.confirmTitle')}
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                {t('editPlan.confirmMessage')}
              </p>
            </div>
          </div>
        )}

        <div className="space-y-6 py-4">
          {/* Section 1: Basic Info */}
          <div className="p-4 bg-muted/30 rounded-lg border">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-4">
              Basic Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <Label className="text-sm mb-2 block">Age</Label>
                <Input
                  type="number"
                  min="0"
                  max="120"
                  placeholder="e.g., 78"
                  value={formData.age || ""}
                  onChange={(e) => updateFormData({ age: parseInt(e.target.value) || undefined })}
                />
              </div>
              <div>
                <Label className="text-sm mb-2 block">State</Label>
                <select
                  className="w-full px-3 py-2 text-sm border border-border rounded-md focus:ring-2 focus:ring-primary bg-background"
                  value={formData.state || ''}
                  onChange={(e) => updateFormData({ state: e.target.value })}
                >
                  <option value="">Select a state</option>
                  {US_STATES.map(s => (
                    <option key={s.code} value={s.code}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <Label className="text-sm mb-2 block">Conditions Affecting Care</Label>
              <p className="text-xs text-muted-foreground mb-3">
                Select up to {MAX_CONDITIONS}. Choose the conditions that most affect day-to-day care or supervision.
              </p>
              
              {/* Selection counter */}
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-medium ${selectedConditions.length >= MAX_CONDITIONS && !selectedConditions.includes('none') ? 'text-amber-600' : 'text-muted-foreground'}`}>
                  {selectedConditions.includes('none') ? 'None selected' : `${selectedConditions.length}/${MAX_CONDITIONS} selected`}
                </span>
                {selectedConditions.length >= MAX_CONDITIONS && !selectedConditions.includes('none') && (
                  <span className="text-xs text-amber-600">Maximum reached</span>
                )}
              </div>

              {/* Multi-select grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1">
                {DIAGNOSIS_OPTIONS.map(opt => {
                  const isSelected = selectedConditions.includes(opt.value);
                  const isDisabled = !isSelected && selectedConditions.length >= MAX_CONDITIONS && !selectedConditions.includes('none');
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => toggleCondition(opt.value)}
                      disabled={isDisabled}
                      className={`px-3 py-2 text-xs rounded-lg border transition-all text-left ${
                        isSelected
                          ? 'bg-primary text-primary-foreground border-primary'
                          : isDisabled
                            ? 'bg-muted/50 text-muted-foreground border-border cursor-not-allowed opacity-50'
                            : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Exclusive "none" option */}
              <div className="mt-3 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => toggleCondition('none')}
                  className={`w-full px-3 py-2 text-xs rounded-lg border transition-all text-left ${
                    selectedConditions.includes('none')
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:border-primary/50'
                  }`}
                >
                  {EXCLUSIVE_DIAGNOSIS_OPTION.label}
                </button>
              </div>
            </div>

            {/* Care Timeline Fields - optional for personalized estimates */}
            {selectedConditions.length > 0 && !selectedConditions.includes('none') && (
              <div className="mt-4 p-3 bg-background rounded-lg border space-y-3">
                <p className="text-xs text-muted-foreground">
                  Optional: Add timing details for a personalized care timeline estimate.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs mb-1 block">Years since symptoms first noticed</Label>
                    <Input
                      type="number"
                      min="0"
                      max="50"
                      placeholder="e.g., 3"
                      value={formData.years_since_symptoms ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateFormData({ years_since_symptoms: val === "" ? undefined : parseInt(val) });
                      }}
                      className="text-sm"
                    />
                    <p className="text-xs text-muted-foreground mt-1">When did you first notice changes?</p>
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Years since formal diagnosis</Label>
                    <Input
                      type="number"
                      min="0"
                      max="50"
                      placeholder="e.g., 1"
                      value={formData.years_since_diagnosis ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateFormData({ years_since_diagnosis: val === "" ? undefined : parseInt(val) });
                      }}
                      className="text-sm"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Leave blank if not yet diagnosed.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Current Situation */}
          <div className="p-4 bg-muted/30 rounded-lg border">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-4">
              Current Situation
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm mb-2 block">Medicaid Status</Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: "not_applied", label: "Not yet applied" },
                    { value: "applied", label: "Applied, waiting" },
                    { value: "currently_on", label: "Currently on Medicaid" },
                    { value: "unknown", label: "Not sure" },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateFormData({ medicaid_status: option.value as any })}
                      className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                        formData.medicaid_status === option.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm mb-2 block">Currently Receiving Care</Label>
                <div className="grid grid-cols-2 gap-2">
                  {CARE_RECEIVING_OPTIONS.map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateFormData({ receiving_care: option.value as any })}
                      className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                        formData.receiving_care === option.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm mb-2 block">Level of Care Needed</Label>
                <div className="grid grid-cols-3 gap-2">
                  {CARE_LEVELS.map(level => (
                    <button
                      key={level.value}
                      type="button"
                      onClick={() => updateFormData({ need_level: level.value as any })}
                      className={`px-3 py-2 text-xs rounded-lg border transition-all ${
                        formData.need_level === level.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm mb-2 block">Memory/Cognitive Issues</Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: false, label: "No" },
                    { value: true, label: "Yes" },
                  ].map(option => (
                    <button
                      key={String(option.value)}
                      type="button"
                      onClick={() => updateFormData({ cognitive_impairment: option.value })}
                      className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                        formData.cognitive_impairment === option.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm mb-2 block">Medicare Status</Label>
                <p className="text-xs text-muted-foreground mb-2">This helps identify additional programs like GUIDE.</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "yes", label: "Yes, on Medicare" },
                    { value: "no", label: "No" },
                    { value: "unknown", label: "Not sure" },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateFormData({ medicare_status: option.value as any })}
                      className={`px-3 py-2 text-xs rounded-lg border transition-all ${
                        formData.medicare_status === option.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm mb-2 block">Veteran Status</Label>
                <p className="text-xs text-muted-foreground mb-2">Veterans and spouses may qualify for VA care benefits.</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "yes", label: "Yes, veteran/spouse" },
                    { value: "no", label: "No" },
                    { value: "unknown", label: "Not sure" },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateFormData({ veteran_status: option.value as any })}
                      className={`px-3 py-2 text-xs rounded-lg border transition-all ${
                        formData.veteran_status === option.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Family & Finances */}
          <div className="p-4 bg-muted/30 rounded-lg border">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-4">
              Family & Finances
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm mb-2 block">Marital Status</Label>
                  <div className="space-y-2">
                    {[
                      { value: "single", label: "Single, widowed, or divorced" },
                      { value: "married_community_spouse", label: "Married with spouse at home" },
                    ].map(option => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => updateFormData({ marital_status: option.value as any })}
                        className={`w-full px-3 py-2 text-sm rounded-lg border transition-all text-left ${
                          formData.marital_status === option.value
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-background border-border hover:border-primary/50'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-sm mb-2 block">Home Ownership</Label>
                  <div className="space-y-2">
                    {[
                      { value: true, label: "Yes, owns a home" },
                      { value: false, label: "No, rents or lives with family" },
                    ].map(option => (
                      <button
                        key={String(option.value)}
                        type="button"
                        onClick={() => updateFormData({ homeowner: option.value })}
                        className={`w-full px-3 py-2 text-sm rounded-lg border transition-all text-left ${
                          formData.homeowner === option.value
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-background border-border hover:border-primary/50'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Home Value & Mortgage (conditional) */}
              {formData.homeowner && (
                <div className="p-3 bg-background rounded-lg border space-y-3">
                  <p className="text-xs text-muted-foreground">
                    Home equity helps with asset protection planning.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs mb-1 block">Home Value</Label>
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground text-sm">$</span>
                        <Input
                          type="number"
                          min="0"
                          placeholder="350,000"
                          value={formData.home_value || ""}
                          onChange={(e) => updateFormData({ home_value: parseInt(e.target.value) || undefined })}
                          className="text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs mb-1 block">Mortgage Balance</Label>
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground text-sm">$</span>
                        <Input
                          type="number"
                          min="0"
                          placeholder="125,000"
                          value={formData.mortgage_owed ?? ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateFormData({ mortgage_owed: val === "" ? undefined : parseInt(val) });
                          }}
                          className="text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Income */}
              <div>
                <Label className="text-sm mb-2 block">Monthly Income</Label>
                <div className="flex items-center gap-2 mb-2 max-w-[200px]">
                  <span className="text-muted-foreground text-sm">$</span>
                  <Input
                    type="number"
                    min="0"
                    placeholder="Exact amount"
                    value={formData.exact_income || ""}
                    onChange={(e) => {
                      const value = parseInt(e.target.value) || undefined;
                      updateFormData({ 
                        exact_income: value,
                        income_bucket: value ? undefined : formData.income_bucket
                      });
                    }}
                    className="text-sm"
                  />
                  <span className="text-xs text-muted-foreground">/mo</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">Or select a range:</p>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {INCOME_BUCKETS.map(bucket => (
                    <button
                      key={bucket.value}
                      type="button"
                      onClick={() => updateFormData({ income_bucket: bucket.value as any, exact_income: undefined })}
                      disabled={!!formData.exact_income}
                      className={`px-2 py-2 text-xs rounded-lg border transition-all ${
                        !formData.exact_income && formData.income_bucket === bucket.value
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : formData.exact_income
                          ? 'bg-muted/50 border-border opacity-50 cursor-not-allowed'
                          : 'bg-background border-border hover:border-emerald-500/50'
                      }`}
                    >
                      <span className="block leading-tight break-words">{bucket.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Assets */}
              <div>
                <Label className="text-sm mb-2 block">Savings/Assets</Label>
                <div className="flex items-center gap-2 mb-2 max-w-[200px]">
                  <span className="text-muted-foreground text-sm">$</span>
                  <Input
                    type="number"
                    min="0"
                    placeholder="Exact amount"
                    value={formData.exact_assets || ""}
                    onChange={(e) => {
                      const value = parseInt(e.target.value) || undefined;
                      updateFormData({ 
                        exact_assets: value,
                        assets_bucket: value ? undefined : formData.assets_bucket
                      });
                    }}
                    className="text-sm"
                  />
                </div>
                <p className="text-xs text-muted-foreground mb-2">Or select a range:</p>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {ASSET_BUCKETS.map(bucket => (
                    <button
                      key={bucket.value}
                      type="button"
                      onClick={() => updateFormData({ assets_bucket: bucket.value as any, exact_assets: undefined })}
                      disabled={!!formData.exact_assets}
                      className={`px-2 py-2 text-xs rounded-lg border transition-all ${
                        !formData.exact_assets && formData.assets_bucket === bucket.value
                          ? 'bg-blue-600 text-white border-blue-600'
                          : formData.exact_assets
                          ? 'bg-muted/50 border-border opacity-50 cursor-not-allowed'
                          : 'bg-background border-border hover:border-blue-500/50'
                      }`}
                    >
                      <span className="block leading-tight break-words">{bucket.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={handleClose} disabled={isSaving}>
            {t('editPlan.cancel')}
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t('editPlan.saving')}
              </>
            ) : showConfirmation ? (
              t('editPlan.confirmSave')
            ) : (
              t('editPlan.save')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};