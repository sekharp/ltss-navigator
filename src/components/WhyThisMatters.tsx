import { HelpCircle, Lightbulb } from "lucide-react";

interface WhyThisMattersProps {
  children: React.ReactNode;
  variant?: 'info' | 'tip';
}

export const WhyThisMatters = ({ children, variant = 'info' }: WhyThisMattersProps) => {
  const Icon = variant === 'tip' ? Lightbulb : HelpCircle;
  
  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg text-xs sm:text-sm ${
      variant === 'tip' 
        ? 'bg-secondary/10 border border-secondary/20' 
        : 'bg-primary/5 border border-primary/10'
    }`}>
      <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
        variant === 'tip' ? 'text-secondary' : 'text-primary'
      }`} />
      <p className="text-muted-foreground leading-relaxed">{children}</p>
    </div>
  );
};

export const EmotionalSupport = () => (
  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10 rounded-lg p-4 mb-6">
    <p className="text-sm text-center text-muted-foreground leading-relaxed">
      <span className="text-primary font-medium">You're not alone.</span> Millions of families struggle with long-term care planning. 
      This tool helps you take control and find the support you need.
    </p>
  </div>
);
