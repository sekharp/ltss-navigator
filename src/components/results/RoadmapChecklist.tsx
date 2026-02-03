import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Calendar, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useParams } from "react-router-dom";

interface RoadmapChecklistProps {
  intakeData: any;
  accessToken?: string | null;
}

interface CheckedItem {
  checkedAt: string; // ISO date string
}

type ChecklistProgress = Record<string, CheckedItem>;

export const RoadmapChecklist = ({ intakeData, accessToken }: RoadmapChecklistProps) => {
  const { id: resultId } = useParams();
  const [checkedItems, setCheckedItems] = useState<ChecklistProgress>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);

  // Load checklist progress on mount
  useEffect(() => {
    const loadProgress = async () => {
      // First try sessionStorage
      const storedProgress = sessionStorage.getItem('ltss-checklist-progress');
      if (storedProgress) {
        try {
          setCheckedItems(JSON.parse(storedProgress));
        } catch (e) {
          console.error('Error parsing stored checklist progress:', e);
        }
      }

      // If we have a result ID, load from database (takes precedence)
      if (resultId) {
        const { data, error } = await supabase
          .from('saved_results')
          .select('checklist_progress')
          .eq('id', resultId)
          .maybeSingle();

        if (data?.checklist_progress && !error) {
          const progress = data.checklist_progress as unknown as ChecklistProgress;
          setCheckedItems(progress);
          sessionStorage.setItem('ltss-checklist-progress', JSON.stringify(progress));
        }
        
        // Check if we have write access (need access token to update)
        // If viewing someone else's result, they can't modify it
        const storedToken = sessionStorage.getItem(`ltss-access-token-${resultId}`);
        if (!storedToken && !accessToken) {
          setIsReadOnly(true);
        } else {
          setIsReadOnly(false);
        }
      }
    };

    loadProgress();
  }, [resultId, accessToken]);

  // Save progress to database and sessionStorage
  const saveProgress = useCallback(async (newProgress: ChecklistProgress) => {
    // Always save to sessionStorage immediately
    sessionStorage.setItem('ltss-checklist-progress', JSON.stringify(newProgress));

    // Save to database if we have a result ID AND the access token
    if (resultId && !isReadOnly) {
      // Get the access token from props or sessionStorage
      const token = accessToken || sessionStorage.getItem(`ltss-access-token-${resultId}`);
      
      if (token) {
        setIsSaving(true);
        try {
          // Verify ownership by matching access_token before update
          await supabase
            .from('saved_results')
            .update({ checklist_progress: newProgress as any })
            .eq('id', resultId)
            .eq('access_token', token);
        } catch (error) {
          console.error('Error saving checklist progress:', error);
        } finally {
          setIsSaving(false);
        }
      }
    }
  }, [resultId, isReadOnly, accessToken]);

  const toggleItem = (id: string) => {
    // Allow local toggles even in read-only mode (just won't persist to DB)
    const newChecked = { ...checkedItems };
    if (newChecked[id]) {
      delete newChecked[id];
    } else {
      newChecked[id] = {
        checkedAt: new Date().toISOString()
      };
    }
    setCheckedItems(newChecked);
    saveProgress(newChecked);
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  const hasTransfers = intakeData?.transfers_60mo === true;
  const isHomeowner = intakeData?.homeowner === true;

  const phases = [
    {
      title: "This Week",
      subtitle: "Start here",
      color: "bg-emerald-600",
      icon: <Clock className="w-4 h-4" />,
      items: [
        { id: "doc-care", text: "Write down examples of daily help they need" },
        { id: "contact-aaa", text: "Call your local aging office (AAA) for free guidance" },
        { id: "list-finances", text: "Make a simple list of income and bank accounts" },
        { id: "gather-id", text: "Find ID cards and Social Security info" }
      ]
    },
    {
      title: "Next Few Weeks",
      subtitle: "Gather what you need",
      color: "bg-amber-600",
      icon: <Calendar className="w-4 h-4" />,
      items: [
        { id: "doctor-docs", text: "Ask the doctor to write about their care needs" },
        { id: "collect-docs", text: "Pull together bank statements and tax returns" },
        ...(isMarried ? [{ id: "spousal-rules", text: "Ask a counselor about spouse protections" }] : []),
        ...(hasTransfers ? [{ id: "transfer-docs", text: "List any money or gifts given in the past 5 years" }] : []),
        ...(isHomeowner ? [{ id: "home-docs", text: "Find your home deed and mortgage papers" }] : [])
      ]
    },
    {
      title: "When Ready",
      subtitle: "Apply for benefits",
      color: "bg-primary",
      icon: <CheckCircle className="w-4 h-4" />,
      items: [
        { id: "submit-app", text: "Submit the Medicaid application with your documents" },
        { id: "work-aaa", text: "Work with aging office or county for help" },
        { id: "follow-up", text: "If no word in 45 days, call to check status" },
        { id: "appeal", text: "If denied, you may appeal—ask for help" }
      ]
    }
  ];

  const totalItems = phases.reduce((acc, p) => acc + p.items.length, 0);
  const completedItems = Object.keys(checkedItems).length;

  return (
    <Card className="mb-8 shadow-soft overflow-hidden w-full max-w-full">
      <div className="bg-secondary px-3 sm:px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Your Action Steps
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {isSaving && (
              <span className="text-white/60 text-xs">Saving...</span>
            )}
            <Badge variant="secondary" className="bg-white/20 text-white">
              {completedItems}/{totalItems} done
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <p className="text-sm text-muted-foreground mb-2">
          Take it one step at a time. Check off items as you go—there's no rush.
        </p>
        <p className="text-sm text-secondary/80 italic mb-4">
          💚 Many families feel overwhelmed at this stage. Remember: you don't have to do everything at once. Each small step matters.
        </p>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary transition-all duration-300"
              style={{ width: `${(completedItems / totalItems) * 100}%` }}
            />
          </div>
        </div>

        {/* Three Phase Columns */}
        <div className="grid md:grid-cols-3 gap-4">
          {phases.map((phase) => (
            <div key={phase.title} className="border rounded-lg overflow-hidden">
              <div className={`${phase.color} px-3 py-2 flex items-center gap-2`}>
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-white">
                  {phase.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{phase.title}</h3>
                  <span className="text-white/80 text-xs">{phase.subtitle}</span>
                </div>
              </div>
              <div className="p-3 space-y-2">
                {phase.items.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  const checkedDate = checkedItems[item.id]?.checkedAt;
                  
                  return (
                    <label
                      key={item.id}
                      className="flex items-start gap-2 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item.id)}
                        className="mt-1 w-4 h-4 rounded border-2 border-muted-foreground text-secondary focus:ring-secondary"
                      />
                      <div className="flex-1 min-w-0">
                        <span className={`text-sm block ${isChecked ? 'line-through text-muted-foreground' : ''}`}>
                          {item.text}
                        </span>
                        {isChecked && checkedDate && (
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                            <CheckCircle className="w-3 h-3" />
                            Done {formatDate(checkedDate)}
                          </span>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
