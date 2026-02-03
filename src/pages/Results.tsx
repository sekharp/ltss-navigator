import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { HeroButton } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle, Scale, ExternalLink } from "lucide-react";
import { EvaluationResponse, IntakePayload } from "@/types/schemas";
import { t, initializeLanguage, getCurrentLanguage, type Language } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { evaluateEligibility } from "@/lib/api";
import { toast } from "sonner";

// Result components
import { OverviewHero } from "@/components/results/OverviewHero";
import { DiagnosisSummary } from "@/components/results/DiagnosisSummary";
import { EligibilityCards } from "@/components/results/EligibilityCards";
import { RoadmapChecklist } from "@/components/results/RoadmapChecklist";
import { AdditionalSupports } from "@/components/results/AdditionalSupports";
import { LegalHelpSection } from "@/components/results/LegalHelpSection";
import { CompactDisclaimer } from "@/components/results/CompactDisclaimer";
import { SpendDownGuidance } from "@/components/results/SpendDownGuidance";
import { BenefitValueEstimation } from "@/components/results/BenefitValueEstimation";
import { EligibilitySnapshot } from "@/components/results/EligibilitySnapshot";
import { ReadinessScore } from "@/components/results/ReadinessScore";
import { ActionSummaryDownload } from "@/components/results/ActionSummaryDownload";
import { ProjectedTimeline } from "@/components/results/ProjectedTimeline";
import { MedicaidCareOptions } from "@/components/results/MedicaidCareOptions";
import { AIQAPanel } from "@/components/AIQAPanel";
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { StickySummaryBar } from "@/components/results/StickySummaryBar";
import { SavingsComparisonChart } from "@/components/results/SavingsComparisonChart";
import { ResultsSidebar } from "@/components/results/ResultsSidebar";
import { EditPlanModal } from "@/components/results/EditPlanModal";
import { CareTimelineEstimator } from "@/components/results/CareTimelineEstimator";
import { CaregiverWellnessCard } from "@/components/results/CaregiverWellnessCard";
import { TransferLookbackWarning } from "@/components/results/TransferLookbackWarning";
import { StateBadge } from "@/components/results/StateBadge";
import { DiseaseGuidance } from "@/components/DiseaseGuidance";
import { PersonalizedRoadmap } from "@/components/PersonalizedRoadmap";
import { ReferralReasoning } from "@/components/results/ReferralReasoning";
import { ProfileContextBar } from "@/components/results/ProfileContextBar";

const Results = () => {
  const { id: resultId } = useParams();
  const navigate = useNavigate();
  const [evaluation, setEvaluation] = useState<EvaluationResponse | null>(null);
  const [intakeData, setIntakeData] = useState<IntakePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Store scroll positions per tab
  const scrollPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    const loadResults = async () => {
      setLoading(true);
      
      if (resultId) {
        const { data, error } = await supabase
          .from('saved_results')
          .select('*')
          .eq('id', resultId)
          .maybeSingle();
        
        if (data && !error) {
          const evalData = data.evaluation_data as unknown as EvaluationResponse;
          const intake = data.intake_data as unknown as IntakePayload;
          setEvaluation(evalData);
          setIntakeData(intake);
          setShareUrl(`${window.location.origin}/results/${resultId}`);
          sessionStorage.setItem('ltss-evaluation', JSON.stringify(evalData));
          sessionStorage.setItem('ltss-intake', JSON.stringify(intake));
          sessionStorage.setItem('ltss-result-id', resultId);
          
          // Store access token if this is the owner's session
          // Check if we have a stored token for this result
          const storedToken = sessionStorage.getItem(`ltss-access-token-${resultId}`);
          if (storedToken) {
            setAccessToken(storedToken);
          } else if ((data as any).access_token) {
            // If viewing from a fresh load without stored token, user is read-only
            // They can view but not update
            setAccessToken(null);
          }
        }
      } else {
        const stored = sessionStorage.getItem('ltss-evaluation');
        const storedIntake = sessionStorage.getItem('ltss-intake');
        if (stored) {
          setEvaluation(JSON.parse(stored));
          if (storedIntake) {
            setIntakeData(JSON.parse(storedIntake));
          }
        }
        // Check for access token from last saved result
        const storedResultId = sessionStorage.getItem('ltss-result-id');
        if (storedResultId) {
          const storedToken = sessionStorage.getItem(`ltss-access-token-${storedResultId}`);
          if (storedToken) {
            setAccessToken(storedToken);
          }
        }
      }
      
      setLoading(false);
    };
    
    loadResults();
    initializeLanguage();
    // Scroll to top when results page loads
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [resultId]);

  // Handle sticky bar visibility based on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom;
        setShowStickyBar(heroBottom < 0);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle tab change with scroll position memory
  const handleTabChange = useCallback((newTab: string) => {
    // Save current scroll position for the current tab
    scrollPositions.current[activeTab] = window.scrollY;
    
    // Change tab
    setActiveTab(newTab);
    
    // Restore scroll position for the new tab, or scroll to top if not visited
    const savedPosition = scrollPositions.current[newTab];
    if (savedPosition !== undefined) {
      // Small delay to allow content to render
      setTimeout(() => {
        window.scrollTo({ top: savedPosition, behavior: 'instant' });
      }, 0);
    } else {
      // First time visiting this tab, scroll to top
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);

  const getIntakeData = () => intakeData || JSON.parse(sessionStorage.getItem('ltss-intake') || '{}');

  // Handle saving edited plan
  const handleSaveEditedPlan = async (updatedData: IntakePayload) => {
    try {
      // Re-evaluate eligibility with updated data
      const result = await evaluateEligibility(updatedData);
      
      // Save to database - access_token is auto-generated by default
      const { data: savedResult, error } = await supabase
        .from('saved_results')
        .insert([{
          intake_data: updatedData,
          evaluation_data: result
        }] as any)
        .select('id, access_token')
        .single();
      
      if (error) {
        console.error('Error saving updated results:', error);
        // Update sessionStorage anyway
        sessionStorage.setItem('ltss-evaluation', JSON.stringify(result));
        sessionStorage.setItem('ltss-intake', JSON.stringify(updatedData));
        setEvaluation(result);
        setIntakeData(updatedData);
        toast.success(t('editPlan.title'), {
          description: 'Your plan has been updated.'
        });
        return;
      }
      
      // Store the access token for this result to enable future updates
      const newToken = (savedResult as any).access_token;
      if (newToken) {
        sessionStorage.setItem(`ltss-access-token-${savedResult.id}`, newToken);
        setAccessToken(newToken);
      }
      
      // Update state and sessionStorage
      sessionStorage.setItem('ltss-evaluation', JSON.stringify(result));
      sessionStorage.setItem('ltss-intake', JSON.stringify(updatedData));
      sessionStorage.setItem('ltss-result-id', savedResult.id);
      setEvaluation(result);
      setIntakeData(updatedData);
      setShareUrl(`${window.location.origin}/results/${savedResult.id}`);
      
      // Navigate to new result URL
      navigate(`/results/${savedResult.id}`, { replace: true });
      
      toast.success(t('editPlan.title'), {
        description: 'Your plan has been updated with your new answers.'
      });
    } catch (error) {
      console.error('Error updating plan:', error);
      toast.error('Error updating plan', {
        description: 'Please try again.'
      });
      throw error;
    }
  };

  // Calculate legal guidance reasons for inline banner
  const getLegalGuidanceReasons = (intake: IntakePayload): string[] => {
    const reasons: string[] = [];
    if (intake?.transfers_60mo) {
      reasons.push("recent asset transfers within the last 5 years");
    }
    if (['3-4k', '>4k'].includes(intake?.income_bucket) && intake?.setting === 'nursing_facility') {
      reasons.push("income that may exceed Medicaid limits for nursing facility care");
    }
    if (intake?.marital_status === 'married_community_spouse' && intake?.homeowner) {
      reasons.push("home ownership while married (spousal protections available)");
    }
    return reasons;
  };

  if (loading) {
    return (
      <Layout showBackButton backTo="/start">
        <div className="text-center py-16">
          <div className="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-bold mb-4">Loading your results...</h1>
        </div>
      </Layout>
    );
  }

  if (!evaluation) {
    return (
      <Layout showBackButton backTo="/start">
        <div className="text-center py-16">
          <AlertCircle className="w-16 h-16 text-warning mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-bold mb-4">{t('page.results.noResults')}</h1>
          <p className="text-muted-foreground mb-8">{t('page.results.tryAgain')}</p>
          <Link to="/start">
            <HeroButton>{t('page.results.tryAgain')}</HeroButton>
          </Link>
        </div>
      </Layout>
    );
  }

  const intake = getIntakeData();
  const legalReasons = getLegalGuidanceReasons(intake);

  // Render tab content based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div ref={heroRef}>
              <OverviewHero 
                intakeData={intake} 
                shareUrl={shareUrl} 
                onNavigate={handleTabChange}
                onEditPlan={() => setShowEditModal(true)}
              />
            </div>

            {/* Readiness Score */}
            <ReadinessScore intakeData={intake} evaluation={evaluation} />

            {/* Legal Guidance Banner */}
            {legalReasons.length > 0 && (
              <Card className="border-2 border-amber-400/50 bg-amber-50 dark:bg-amber-950/20">
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-full flex items-center justify-center flex-shrink-0">
                      <Scale className="w-5 h-5 text-amber-700 dark:text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-amber-900 dark:text-amber-200 mb-2">
                        Your Situation May Benefit from Legal Guidance
                      </h3>
                      <p className="text-sm text-amber-800 dark:text-amber-300 mb-3">
                        Based on your responses, your situation includes: <strong>{legalReasons.join("; ")}</strong>.
                      </p>
                      <p className="text-sm text-amber-700 dark:text-amber-400">
                        Both free nonprofit legal help and private elder law attorneys are available.
                        <button 
                          onClick={() => handleTabChange('resources')}
                          className="inline-flex items-center gap-1 ml-1 underline hover:no-underline"
                        >
                          Jump to resources <ExternalLink className="w-3 h-3" />
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Transfer Lookback Warning - shown if Yes or Not Sure */}
            <TransferLookbackWarning 
              intakeData={intake} 
              onJumpToResources={() => handleTabChange('resources')} 
            />

            {/* Compact Caregiver Wellness Note */}
            <CaregiverWellnessCard variant="compact" />

            {/* 5-Year Savings Chart */}
            <SavingsComparisonChart intakeData={intake} />
          </div>
        );

      case 'benefits':
        return (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="font-heading text-2xl font-bold mb-1">Your Benefits & Eligibility</h2>
              <p className="text-muted-foreground text-sm">
                See what Medicaid could cover for your family and how eligibility works.
              </p>
            </div>

            {/* Benefit Value Estimation - lead with the value */}
            <BenefitValueEstimation intakeData={intake} />

            {/* Eligibility Snapshot - income & assets status */}
            <EligibilitySnapshot intakeData={intake} />

            {/* Eligibility Cards - what Medicaid looks at */}
            <EligibilityCards intakeData={intake} />

            {/* Spend-Down Guidance */}
            <SpendDownGuidance intakeData={intake} />
          </div>
        );

      case 'careplan':
        return (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="font-heading text-2xl font-bold mb-1">Your Care Plan</h2>
              <p className="text-muted-foreground text-sm">
                Understanding the journey ahead—what care looks like and what options are available.
              </p>
            </div>

            {/* Care Timeline Estimator - shows journey progress */}
            <CareTimelineEstimator intakeData={intake} />

            {/* Disease-Specific Guidance - comprehensive info about the condition */}
            {((intake?.conditions_selected && intake.conditions_selected.length > 0 && !intake.conditions_selected.includes('none') && !intake.conditions_selected.includes('not_sure')) ||
              (intake?.primary_diagnosis && intake.primary_diagnosis !== 'none' && intake.primary_diagnosis !== 'not_sure')) && (
              <DiseaseGuidance conditions={intake?.conditions_selected?.length > 0 ? intake.conditions_selected : [intake.primary_diagnosis]} />
            )}

            {/* Caregiver Wellness - Why support matters for the whole family */}
            <CaregiverWellnessCard variant="full" showStats={true} />

            {/* Diagnosis Summary - condition, progression, care needs */}
            {intake?.health_conditions?.secondary_conditions?.length > 0 && (
              <DiagnosisSummary conditions={intake.health_conditions.secondary_conditions} />
            )}

            {/* Medicaid Care Options - HCBS, home care, etc. */}
            <MedicaidCareOptions intakeData={intake} />
          </div>
        );

      case 'actions':
        return (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="font-heading text-2xl font-bold mb-1">Your Action Steps</h2>
              <p className="text-muted-foreground text-sm">
                Follow this simple roadmap to work toward Medicaid eligibility.
              </p>
            </div>

            {/* Projected Timeline */}
            <ProjectedTimeline intakeData={intake} />

            {/* Roadmap Checklist */}
            <RoadmapChecklist intakeData={intake} accessToken={accessToken} />

            {/* AI-Generated Personalized Roadmap */}
            <PersonalizedRoadmap 
              screenerData={intake} 
              onEditPlan={() => setShowEditModal(true)}
              onAskQuestion={() => handleTabChange('resources')}
            />

            {/* Additional Supports */}
            <AdditionalSupports intakeData={intake} />
          </div>
        );

      case 'resources':
        return (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="font-heading text-2xl font-bold mb-1">Help & Resources</h2>
              <p className="text-muted-foreground text-sm">
                Connect with free help and support in your area.
              </p>
            </div>

            {/* AI-Generated Referral Reasoning */}
            <ReferralReasoning screenerData={intake} />

            {/* Legal Help & Resources */}
            <div id="legal-help">
              <LegalHelpSection intakeData={intake} evaluation={evaluation} />
            </div>

            {/* Downloadable Action Summary */}
            <ActionSummaryDownload intakeData={intake} evaluation={evaluation} />

            {/* AI Q&A Panel */}
            <div id="qa-section">
              <CollapsibleSection
                title="Ask Follow-Up Questions"
                icon={<CheckCircle className="w-5 h-5" />}
                iconBgColor="bg-primary"
                defaultOpen={true}
                previewContent={<p className="text-sm text-muted-foreground">Get AI-powered answers to your specific questions</p>}
              >
                <AIQAPanel screenerData={intake} />
              </CollapsibleSection>
            </div>

            {/* Compact Disclaimer */}
            <CompactDisclaimer />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout showBackButton backTo="/start">
      {/* Sticky Summary Bar */}
      <StickySummaryBar intakeData={intake} isVisible={showStickyBar} />
      
      {/* Profile Context Bar - Hidden on overview (redundant with hero), shown on other tabs */}
      {activeTab !== 'overview' && (
        <ProfileContextBar intakeData={intake} className="-mx-4 sm:-mx-6 lg:-mx-8 mb-6" />
      )}
      
      <div className="flex gap-6 w-full pb-24 lg:pb-8 items-start">
        {/* Sidebar Navigation */}
        <ResultsSidebar 
          activeTab={activeTab} 
          onTabChange={handleTabChange}
          intakeData={intake}
          onEditPlan={() => setShowEditModal(true)}
        />

        {/* Main Content */}
        <main className="flex-1 min-w-0 w-full overflow-x-hidden">
          {renderTabContent()}
        </main>
      </div>

      {/* Edit Plan Modal */}
      <EditPlanModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        intakeData={intake}
        onSave={handleSaveEditedPlan}
      />
    </Layout>
  );
};

export default Results;
