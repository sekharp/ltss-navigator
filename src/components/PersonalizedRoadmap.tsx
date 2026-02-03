import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, Clock, AlertCircle, DollarSign, Shield, Users, Home, 
  ChevronDown, ChevronUp, RefreshCw, Pencil, FileDown, MessageCircle,
  CheckCircle, Calendar, AlertTriangle, Heart, Info
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { t, getCurrentLanguage } from '@/lib/i18n';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface PersonalizedRoadmapProps {
  screenerData: any;
  onRoadmapGenerated?: (roadmap: string) => void;
  onEditPlan?: () => void;
  onAskQuestion?: () => void;
}

// Section configuration with icons and colors
const SECTION_CONFIG: Record<string, { icon: any; color: string; bgColor: string }> = {
  'eligibility': { icon: CheckCircle, color: 'text-emerald-600', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'next': { icon: Calendar, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'asset': { icon: Shield, color: 'text-violet-600', bgColor: 'bg-violet-100 dark:bg-violet-900/30' },
  'protecting': { icon: Home, color: 'text-violet-600', bgColor: 'bg-violet-100 dark:bg-violet-900/30' },
  'families': { icon: Users, color: 'text-teal-600', bgColor: 'bg-teal-100 dark:bg-teal-900/30' },
  'face': { icon: Users, color: 'text-teal-600', bgColor: 'bg-teal-100 dark:bg-teal-900/30' },
  'journey': { icon: Clock, color: 'text-amber-600', bgColor: 'bg-amber-100 dark:bg-amber-900/30' },
  'outlook': { icon: Clock, color: 'text-amber-600', bgColor: 'bg-amber-100 dark:bg-amber-900/30' },
  'pitfall': { icon: AlertTriangle, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'warning': { icon: AlertTriangle, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'encouragement': { icon: Heart, color: 'text-pink-600', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'support': { icon: Heart, color: 'text-pink-600', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
};

const getSectionConfig = (heading: string) => {
  const lowerHeading = heading.toLowerCase();
  for (const [key, config] of Object.entries(SECTION_CONFIG)) {
    if (lowerHeading.includes(key)) {
      return config;
    }
  }
  return { icon: Sparkles, color: 'text-primary', bgColor: 'bg-primary/10' };
};

export const PersonalizedRoadmap = ({ 
  screenerData, 
  onRoadmapGenerated,
  onEditPlan,
  onAskQuestion 
}: PersonalizedRoadmapProps) => {
  const [roadmap, setRoadmap] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0, 1, 2])); // First 3 open by default
  const [showAllSections, setShowAllSections] = useState(false);
  const hasGeneratedRef = useRef(false);

  useEffect(() => {
    if (!hasGeneratedRef.current) {
      hasGeneratedRef.current = true;
      generateRoadmap();
    }
  }, []);

  const generateRoadmap = async (retryCount = 0) => {
    try {
      console.log('Starting roadmap generation with screenerData:', screenerData, 'retry:', retryCount);
      setLoading(true);
      setError(null);
      hasGeneratedRef.current = true;

      const currentLang = getCurrentLanguage();
      const { data, error: functionError } = await supabase.functions.invoke('personalized-roadmap', {
        body: { 
          screenerData,
          language: currentLang
        }
      });

      if (functionError) {
        console.error('Function error:', functionError);
        // Check if it's a network error and we can retry
        if ((functionError.message?.includes('Failed to fetch') || functionError.message?.includes('NetworkError')) && retryCount < 2) {
          console.log(`Retrying roadmap generation (attempt ${retryCount + 1})...`);
          await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2s before retry
          return generateRoadmap(retryCount + 1);
        }
        setLoading(false);
        throw new Error(functionError.message || 'Failed to send a request to the Edge Function');
      }

      if (!data) {
        console.error('No data in response');
        setLoading(false);
        throw new Error('No data received from function');
      }

      const roadmapContent = typeof data === 'string' ? data : data.roadmap;
      
      if (!roadmapContent || typeof roadmapContent !== 'string') {
        console.error('Invalid roadmap format:', data);
        setLoading(false);
        throw new Error('Invalid roadmap data format');
      }

      setRoadmap(roadmapContent);
      onRoadmapGenerated?.(roadmapContent);
      setLoading(false);
      
    } catch (err) {
      console.error('Error generating roadmap:', err);
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate roadmap';
      // Provide more user-friendly error message
      if (errorMsg.includes('Failed to fetch') || errorMsg.includes('NetworkError')) {
        setError('Network issue - the AI server may be busy. Please try again.');
      } else {
        setError(errorMsg);
      }
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    hasGeneratedRef.current = false;
    generateRoadmap();
  };

  const toggleSection = (index: number) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const toggleAllSections = () => {
    if (showAllSections) {
      setExpandedSections(new Set([0, 1, 2]));
    } else {
      // Expand all
      const allIndices = new Set(Array.from({ length: 10 }, (_, i) => i));
      setExpandedSections(allIndices);
    }
    setShowAllSections(!showAllSections);
  };

  const parseRoadmapSections = (content: string) => {
    if (!content || content.trim().length === 0) {
      return [];
    }
    
    const sections: { heading: string; content: string[] }[] = [];
    const lines = content.split('\n');
    let currentSection: { heading: string; content: string[] } | null = null;

    lines.forEach((line) => {
      const trimmedLine = line.trim();
      
      // Match ## headings (with or without emoji)
      if (trimmedLine.startsWith('## ')) {
        if (currentSection) {
          sections.push(currentSection);
        }
        const heading = trimmedLine.replace('## ', '').replace(/^[#\s]+/, '');
        currentSection = { heading, content: [] };
      } else if (currentSection && trimmedLine) {
        currentSection.content.push(trimmedLine);
      }
    });

    if (currentSection) {
      sections.push(currentSection);
    }

    return sections;
  };

  const parseMarkdownText = (text: string) => {
    // Clean up escape characters
    let cleanedText = text.replace(/\\([\\$])/g, '$1');
    
    // First handle double asterisks (bold) - convert to placeholder to avoid conflict
    cleanedText = cleanedText.replace(/\*\*([^*]+)\*\*/g, '{{BOLD:$1}}');
    
    // Then handle single asterisks (also treat as bold for this use case)
    cleanedText = cleanedText.replace(/\*([^*]+)\*/g, '{{BOLD:$1}}');
    
    // Split by our bold placeholders and render
    const parts = cleanedText.split(/({{BOLD:[^}]+}})/);
    
    return parts.map((part, i) => {
      const boldMatch = part.match(/{{BOLD:(.+)}}/);
      if (boldMatch) {
        return <strong key={i} className="font-semibold text-foreground">{boldMatch[1]}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const renderSectionContent = (contentLines: string[]) => {
    return contentLines.map((line, index) => {
      let trimmedLine = line.trim();
      
      // Skip empty lines
      if (!trimmedLine) return null;
      
      // Handle sub-headings (### )
      if (trimmedLine.startsWith('### ')) {
        const subHeading = trimmedLine.replace('### ', '').replace(/[#]/g, '');
        return (
          <h4 key={index} className="text-sm font-semibold text-foreground mt-4 mb-2">
            {subHeading}
          </h4>
        );
      }
      
      // Handle list items (- or * or numbered)
      if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ') || /^\d+\.\s/.test(trimmedLine)) {
        const listItem = trimmedLine.replace(/^[-*]\s/, '').replace(/^\d+\.\s/, '');
        return (
          <div key={index} className="flex items-start gap-2.5 mb-2 ml-1">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {parseMarkdownText(listItem)}
            </p>
          </div>
        );
      }
      
      // Regular paragraph
      return (
        <p key={index} className="text-sm text-muted-foreground mb-2 leading-relaxed">
          {parseMarkdownText(trimmedLine)}
        </p>
      );
    }).filter(Boolean);
  };

  if (loading) {
    return (
      <Card className="p-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-2xl shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold">{t('roadmap.generating')}</h2>
            <p className="text-xs text-muted-foreground">Creating your personalized plan...</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-4 bg-muted animate-pulse rounded"></div>
          <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
          <div className="h-4 bg-muted animate-pulse rounded w-1/2"></div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6 border-2 border-destructive/30 bg-destructive/5 rounded-2xl shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-destructive/20 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-destructive">{t('roadmap.errorTitle')}</h2>
            <p className="text-xs text-muted-foreground">{error}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleRegenerate} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          {t('roadmap.tryAgain')}
        </Button>
      </Card>
    );
  }

  if (!roadmap || roadmap.trim().length === 0) {
    return (
      <Card className="p-6 border-2 border-amber-400/30 bg-amber-50 dark:bg-amber-950/20 rounded-2xl shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-amber-900 dark:text-amber-200">No Roadmap Generated</h2>
            <p className="text-xs text-amber-700 dark:text-amber-400">The roadmap content is empty.</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleRegenerate} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Try Again
        </Button>
      </Card>
    );
  }

  const sections = parseRoadmapSections(roadmap);

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-muted/10 to-secondary/5 rounded-2xl shadow-md overflow-hidden">
      {/* Header */}
      <div className="p-5 pb-4 border-b border-primary/10 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-foreground leading-tight">
              📋 Your Personalized Medicaid LTSS Roadmap
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Based on everything you've shared, here's a step-by-step strategy tailored to your family's caregiving journey.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary" className="text-xs gap-1">
                <Sparkles className="w-3 h-3" />
                AI-generated using Gemini
              </Badge>
              <span className="text-xs text-muted-foreground">• Updated just now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Sections */}
      <div className="p-4 space-y-2">
        {sections.map((section, index) => {
          const config = getSectionConfig(section.heading);
          const IconComponent = config.icon;
          const isExpanded = expandedSections.has(index);
          const isHidden = !showAllSections && index >= 3 && !expandedSections.has(index);

          if (isHidden && !isExpanded) {
            return null;
          }

          return (
            <Collapsible key={index} open={isExpanded} onOpenChange={() => toggleSection(index)}>
              <CollapsibleTrigger className="w-full">
                <div className={`flex items-center justify-between p-3 rounded-lg transition-colors hover:bg-muted/50 ${isExpanded ? 'bg-muted/30' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${config.bgColor}`}>
                      <IconComponent className={`w-4 h-4 ${config.color}`} />
                    </div>
                    <span className="font-medium text-sm text-foreground text-left">
                      {section.heading}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="px-3 pb-3 pt-1 ml-11">
                  {renderSectionContent(section.content)}
                </div>
              </CollapsibleContent>
            </Collapsible>
          );
        })}

        {/* Show More/Less Button */}
        {sections.length > 3 && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleAllSections}
            className="w-full text-primary hover:text-primary/80 gap-2"
          >
            {showAllSections ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show Full Plan ({sections.length - 3} more sections)
              </>
            )}
          </Button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="p-4 pt-2 border-t border-border/50 bg-muted/20">
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRegenerate}
            className="gap-2 text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate Plan
          </Button>
          {onEditPlan && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onEditPlan}
              className="gap-2 text-xs"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit Info
            </Button>
          )}
          {onAskQuestion && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onAskQuestion}
              className="gap-2 text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Ask a Question
            </Button>
          )}
        </div>
      </div>

      {/* Footer Explainer */}
      <div className="px-4 pb-4">
        <div className="p-3 bg-muted/30 rounded-lg border border-border/50">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground">
              <strong>🤖 This plan was generated by AI</strong> based on your responses. 
              This is educational guidance only and not legal or financial advice. 
              Consult with an elder law attorney or Medicaid specialist for personalized advice.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
