import { Card } from "@/components/ui/card";
import { AlertTriangle, ExternalLink, Scale, Clock, Info } from "lucide-react";
import { IntakePayload } from "@/types/schemas";
import stateProfiles from "@/data/state_profiles.json";

interface TransferLookbackWarningProps {
  intakeData: IntakePayload;
  onJumpToResources?: () => void;
}

export const TransferLookbackWarning = ({ intakeData, onJumpToResources }: TransferLookbackWarningProps) => {
  const shouldShow = intakeData?.asset_transfers_5yr === 'yes' || intakeData?.asset_transfers_5yr === 'not_sure';
  
  if (!shouldShow) return null;

  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  const lookbackMonths = stateProfile?.transfer_lookback_months || 60;
  const lookbackYears = Math.round(lookbackMonths / 12);

  const isUnsure = intakeData.asset_transfers_5yr === 'not_sure';

  return (
    <Card className="border-2 border-amber-400/60 bg-amber-50/80 dark:bg-amber-950/30 shadow-soft overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="font-heading font-semibold text-amber-900 dark:text-amber-100 text-lg">
              Important Medicaid Planning Tip: The {lookbackYears}-Year Lookback
            </h3>
            
            <div className="space-y-2 text-sm text-amber-800 dark:text-amber-200">
              <p>
                Medicaid has a <strong>{lookbackYears}-year "lookback period"</strong> on asset transfers. 
                {isUnsure ? (
                  <> If you're not sure whether any assets were gifted or transferred in the last {lookbackYears} years, it's worth investigating—this could affect eligibility.</>
                ) : (
                  <> Since you indicated assets were transferred or gifted in the past {lookbackYears} years, this could affect your eligibility.</>
                )}
              </p>
              
              <div className="flex items-start gap-2 mt-3">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
                <p>
                  <strong>Penalties may apply</strong> based on the amount and timing of the transfer. The penalty period starts when you apply for Medicaid, not when the transfer occurred.
                </p>
              </div>
              
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
                <p>
                  Some transfers are <strong>exempt</strong> (e.g., to a spouse, disabled child, or certain trusts). An elder law attorney can review your specific situation.
                </p>
              </div>
            </div>

            {/* State-specific note if available */}
            {stateProfile?.estate_recovery_note && (
              <p className="text-xs text-amber-700/80 dark:text-amber-300/80 bg-amber-100/50 dark:bg-amber-900/30 p-2 rounded">
                <strong>{stateName} note:</strong> {stateProfile.estate_recovery_note}
              </p>
            )}

            {/* Call to action */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {onJumpToResources && (
                <button
                  onClick={onJumpToResources}
                  className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 underline underline-offset-2"
                >
                  <Scale className="w-4 h-4" />
                  Jump to Resources
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
              <span className="text-xs text-amber-600 dark:text-amber-400">
                Find local legal aid, elder law attorneys, or SHIP counselors
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
