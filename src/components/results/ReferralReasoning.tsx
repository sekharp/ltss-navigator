import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, Scale, FileText, Heart, Shield, RefreshCw, Sparkles,
  Building, Phone, ExternalLink
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { getCurrentLanguage } from '@/lib/i18n';

interface ReferralReasoningProps {
  screenerData: any;
}

// Icon mapping for different helper types
const HELPER_ICONS: Record<string, any> = {
  'aging': Users,
  'local': Users,
  'adrc': Users,
  'area agency': Users,
  'legal aid': Scale,
  'elder law': Scale,
  'attorney': Scale,
  'ship': FileText,
  'medicare': FileText,
  'veteran': Shield,
  'va': Shield,
  'alzheimer': Heart,
  'dementia': Heart,
};

const getIconForHelper = (heading: string) => {
  const lowerHeading = heading.toLowerCase();
  for (const [key, Icon] of Object.entries(HELPER_ICONS)) {
    if (lowerHeading.includes(key)) {
      return Icon;
    }
  }
  return Users;
};

const getColorForHelper = (heading: string) => {
  const lowerHeading = heading.toLowerCase();
  if (lowerHeading.includes('aging') || lowerHeading.includes('local') || lowerHeading.includes('adrc')) {
    return { text: 'text-teal-600', bg: 'bg-teal-100 dark:bg-teal-900/30', border: 'border-teal-200 dark:border-teal-800' };
  }
  if (lowerHeading.includes('legal') || lowerHeading.includes('attorney')) {
    return { text: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30', border: 'border-amber-200 dark:border-amber-800' };
  }
  if (lowerHeading.includes('ship') || lowerHeading.includes('medicare')) {
    return { text: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30', border: 'border-blue-200 dark:border-blue-800' };
  }
  if (lowerHeading.includes('veteran') || lowerHeading.includes('va')) {
    return { text: 'text-indigo-600', bg: 'bg-indigo-100 dark:bg-indigo-900/30', border: 'border-indigo-200 dark:border-indigo-800' };
  }
  if (lowerHeading.includes('alzheimer') || lowerHeading.includes('dementia')) {
    return { text: 'text-pink-600', bg: 'bg-pink-100 dark:bg-pink-900/30', border: 'border-pink-200 dark:border-pink-800' };
  }
  return { text: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' };
};

export const ReferralReasoning = ({ screenerData }: ReferralReasoningProps) => {
  const [reasoning, setReasoning] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasGeneratedRef = useRef(false);

  useEffect(() => {
    if (!hasGeneratedRef.current) {
      hasGeneratedRef.current = true;
      generateReasoning();
    }
  }, []);

  const generateReasoning = async () => {
    try {
      setLoading(true);
      setError(null);
      hasGeneratedRef.current = true;

      const currentLang = getCurrentLanguage();
      const { data, error: functionError } = await supabase.functions.invoke('referral-reasoning', {
        body: { 
          screenerData,
          language: currentLang
        }
      });

      if (functionError) {
        throw new Error(functionError.message);
      }

      const reasoningContent = typeof data === 'string' ? data : data.reasoning;
      
      if (!reasoningContent || typeof reasoningContent !== 'string') {
        throw new Error('Invalid response format');
      }

      setReasoning(reasoningContent);
    } catch (err) {
      console.error('Error generating referral reasoning:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate recommendations');
    } finally {
      setLoading(false);
    }
  };

  const parseSections = (content: string) => {
    const sections: { heading: string; content: string[] }[] = [];
    const lines = content.split('\n');
    let currentSection: { heading: string; content: string[] } | null = null;

    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Check for ## or ### headings that contain "Why You Might Consider"
      const isRelevantHeading = (trimmedLine.startsWith('## ') || trimmedLine.startsWith('### ')) && 
        trimmedLine.toLowerCase().includes('why you might consider');
      
      if (isRelevantHeading) {
        if (currentSection && currentSection.content.length > 0) {
          sections.push(currentSection);
        }
        // Remove ## or ### prefix and clean up
        const heading = trimmedLine.replace(/^#+\s*/, '').replace(/[#]/g, '');
        currentSection = {
          heading: heading,
          content: []
        };
      } else if (currentSection && trimmedLine && !trimmedLine.startsWith('#')) {
        // Add content but skip other headings and horizontal rules
        if (!trimmedLine.startsWith('---')) {
          currentSection.content.push(trimmedLine);
        }
      }
    }

    if (currentSection && currentSection.content.length > 0) {
      sections.push(currentSection);
    }

    return sections;
  };

  const parseMarkdownText = (text: string) => {
    // Remove asterisks and clean up formatting
    let cleanedText = text.replace(/\\([\\$])/g, '$1');
    cleanedText = cleanedText.replace(/\*([^*]+)\*/g, '$1');
    
    const parts = cleanedText.split(/(\*\*[^*]+\*\*)/);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold">Finding the Right Help for You</h3>
            <p className="text-sm text-muted-foreground">Analyzing your situation...</p>
          </div>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-muted rounded w-full"></div>
              <div className="h-3 bg-muted rounded w-5/6 mt-1"></div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center py-4">
          <p className="text-muted-foreground mb-3">Unable to load personalized recommendations</p>
          <Button variant="outline" size="sm" onClick={() => {
            hasGeneratedRef.current = false;
            generateReasoning();
          }}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  const sections = parseSections(reasoning);

  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-semibold text-white">
                Help That May Fit Your Situation
              </h2>
              <p className="text-xs text-white/80">
                Based on what you've shared with us
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white border-0 text-xs">
            <Sparkles className="w-3 h-3 mr-1" />
            Personalized
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {sections.map((section, index) => {
          const Icon = getIconForHelper(section.heading);
          const colors = getColorForHelper(section.heading);
          
          return (
            <div 
              key={index} 
              className={`rounded-lg border ${colors.border} ${colors.bg} p-4`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${colors.bg}`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-sm mb-2 ${colors.text}`}>
                    {section.heading}
                  </h3>
                  <div className="space-y-2">
                    {section.content.map((line, lineIndex) => (
                      <p key={lineIndex} className="text-sm text-foreground/80 leading-relaxed">
                        {parseMarkdownText(line)}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Regenerate button */}
        <div className="flex justify-center pt-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              hasGeneratedRef.current = false;
              generateReasoning();
            }}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className="w-3 h-3 mr-1" />
            Refresh Recommendations
          </Button>
        </div>

        {/* Footer note */}
        <p className="text-xs text-muted-foreground text-center italic">
          These suggestions are based on your situation. You don't have to use any of them — they're here to help you understand your options.
        </p>
      </div>
    </Card>
  );
};
