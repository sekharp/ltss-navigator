import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, Home, Scale, ExternalLink, Phone, Clock, FileText, Building2, Heart, Building } from "lucide-react";
import usMapBackground from "@/assets/us-map-background.png";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import stateProfiles from "@/data/state_profiles.json";
import { t } from "@/lib/i18n";

interface StateProfile {
  state_code: string;
  state_name: string;
  pathway: string;
  has_qit: boolean;
  transfer_lookback_months: number;
  income_limit: string;
  asset_limit: string;
  level_of_care: string;
  spousal_protections_note: string;
  home_exemption_note: string;
  estate_recovery_note: string;
  key_referral_agencies: string;
  ltss_users: number;
  ltss_hcbs?: number;
  ltss_institutional?: number;
  elder_law_link: string;
  special_rules: string;
  links: {
    ltss_overview: string;
    apply_or_contact: string;
    find_local_office: string;
  };
}

const sortedStates = (stateProfiles as StateProfile[]).sort((a, b) => 
  a.state_name.localeCompare(b.state_name)
);

export const USStateMap = () => {
  const [selectedStateCode, setSelectedStateCode] = useState<string>("CO");
  
  const selectedState = (stateProfiles as StateProfile[]).find(
    s => s.state_code === selectedStateCode
  );

  if (!selectedState) return null;

  const isIncomeCap = selectedState.pathway === "income_cap";

  return (
    <div className="space-y-6">
      {/* State Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <label className="font-medium text-foreground whitespace-nowrap">{t('stateMap.selectState')}</label>
        <Select value={selectedStateCode} onValueChange={setSelectedStateCode}>
          <SelectTrigger className="w-full sm:w-[280px] bg-background border-input">
            <SelectValue placeholder={t('stateMap.chooseState')} />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border z-50 max-h-[300px]">
            {sortedStates.map((state) => (
              <SelectItem key={state.state_code} value={state.state_code}>
                {state.state_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* US Map with State Info Overlay */}
      <div className="relative rounded-xl overflow-hidden">
        <img 
          src={usMapBackground}
          alt="Map of the United States"
          className="w-full max-w-3xl mx-auto opacity-60 dark:opacity-40"
        />
        
        {/* Selected State Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-primary text-primary-foreground px-6 py-4 rounded-xl shadow-xl">
            <p className="text-xl sm:text-2xl font-bold text-center">{selectedState.state_name}</p>
            <p className="text-sm opacity-90 text-center mt-1">
              {isIncomeCap ? t('stateMap.incomeCapState') : t('stateMap.medicallyNeedyState')}
            </p>
          </div>
        </div>
      </div>

      {/* Pathway Badge */}
      <div className="flex justify-center">
        <Badge 
          variant={isIncomeCap ? "default" : "secondary"}
          className="text-sm px-4 py-1.5"
        >
          {isIncomeCap 
            ? t('stateMap.millerTrustRequired')
            : t('stateMap.spendDownAvailable')}
        </Badge>
      </div>

      {/* LTSS Usage Stats */}
      {selectedState.ltss_users > 0 && (
        <Card className="p-5 bg-gradient-to-br from-primary/5 to-secondary/10 border-primary/20">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">
                {t('stateMap.ltssUsers')} {selectedState.state_name}
              </h3>
            </div>
            
            <div className="text-center py-3">
              <p className="text-3xl sm:text-4xl font-bold text-primary">
                {selectedState.ltss_users.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{t('stateMap.totalBeneficiaries')}</p>
            </div>

            {selectedState.ltss_hcbs && selectedState.ltss_institutional && (
              <>
                {/* Visual bar */}
                <div className="h-4 rounded-full overflow-hidden bg-muted flex">
                  <div 
                    className="bg-emerald-500 dark:bg-emerald-400 transition-all"
                    style={{ width: `${(selectedState.ltss_hcbs / selectedState.ltss_users) * 100}%` }}
                  />
                  <div 
                    className="bg-amber-500 dark:bg-amber-400 transition-all"
                    style={{ width: `${(selectedState.ltss_institutional / selectedState.ltss_users) * 100}%` }}
                  />
                </div>

                {/* Breakdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                    <Heart className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    <div>
                      <p className="text-lg font-bold text-foreground">
                        {selectedState.ltss_hcbs.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">{t('stateMap.homeCommunity')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                    <Building className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                    <div>
                      <p className="text-lg font-bold text-foreground">
                        {selectedState.ltss_institutional.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">{t('stateMap.institutionalCare')}</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  {Math.round((selectedState.ltss_hcbs / selectedState.ltss_users) * 100)}% {t('stateMap.percentHomeCare')}
                </p>
              </>
            )}

            <a
              href="https://atiadvisory.com/ltss-users-by-state-and-county"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-primary hover:underline justify-center w-full"
            >
              <ExternalLink className="w-3 h-3" />
              {t('stateMap.dataSource')}
            </a>
          </div>
        </Card>
      )}

      {/* State Details Card */}
      <Card className="p-6 bg-card border-border">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <Building2 className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">{selectedState.state_name} {t('stateMap.overview')}</h2>
          </div>

          {/* Key Limits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">{t('stateMap.incomeLimit')}</p>
                <p className="text-sm text-muted-foreground">{selectedState.income_limit}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">{t('stateMap.assetLimit')}</p>
                <p className="text-sm text-muted-foreground">{selectedState.asset_limit}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Users className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">{t('stateMap.spousalProtections')}</p>
                <p className="text-sm text-muted-foreground">{selectedState.spousal_protections_note}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">{t('stateMap.lookbackPeriod')}</p>
                <p className="text-sm text-muted-foreground">{selectedState.transfer_lookback_months} {t('stateMap.months')}</p>
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Home className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">{t('stateMap.homeExemption')}</p>
                <p className="text-sm text-muted-foreground">{selectedState.home_exemption_note}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Scale className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">{t('stateMap.estateRecovery')}</p>
                <p className="text-sm text-muted-foreground">{selectedState.estate_recovery_note}</p>
              </div>
            </div>
          </div>

          {/* Special Rules */}
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <p className="text-sm font-semibold text-foreground mb-1">{t('stateMap.specialRules')}</p>
            <p className="text-sm text-muted-foreground">{selectedState.special_rules}</p>
          </div>

          {/* Key Referrals */}
          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm font-semibold text-foreground mb-1">{t('stateMap.keyReferrals')}</p>
            <p className="text-sm text-muted-foreground">{selectedState.key_referral_agencies}</p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-border">
            <a
              href={selectedState.links.apply_or_contact}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <Phone className="w-4 h-4" />
              {t('stateMap.applyContact')}
            </a>
            <a
              href={selectedState.links.ltss_overview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              {t('stateMap.officialOverview')}
            </a>
            <a
              href={selectedState.links.find_local_office}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <Building2 className="w-4 h-4" />
              {t('stateMap.findLocalOffice')}
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
};
