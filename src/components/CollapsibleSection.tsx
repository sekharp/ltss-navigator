import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";

interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  iconBgColor?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  previewContent?: React.ReactNode;
}

export const CollapsibleSection = ({
  title,
  icon,
  iconBgColor = "bg-primary",
  children,
  defaultOpen = false,
  previewContent
}: CollapsibleSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Card className="mb-8 shadow-soft overflow-hidden">
      {/* Section Header - Color Band */}
      <div className={`${iconBgColor} px-6 py-3`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">
              {icon}
            </div>
            <h2 className="font-heading text-xl font-semibold text-white">
              {title}
            </h2>
          </div>
          <ChevronDown 
            className={`w-5 h-5 text-white transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
      
      {/* Preview when collapsed */}
      {!isOpen && previewContent && (
        <div className="px-6 py-4 bg-muted/20 border-b">
          {previewContent}
          <button
            onClick={() => setIsOpen(true)}
            className="text-sm text-primary hover:underline mt-2 font-medium"
          >
            Show more →
          </button>
        </div>
      )}
      
      {/* Full content */}
      <div className={`transition-all duration-300 ${
        isOpen ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="p-6 sm:p-8">
          {children}
        </div>
      </div>
    </Card>
  );
};

// Simple section header without collapsibility for key sections
export const SectionHeader = ({
  title,
  icon,
  iconBgColor = "bg-primary",
  children
}: {
  title: string;
  icon: React.ReactNode;
  iconBgColor?: string;
  children: React.ReactNode;
}) => (
  <Card className="mb-8 shadow-soft overflow-hidden">
    <div className={`${iconBgColor} px-6 py-3`}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">
          {icon}
        </div>
        <h2 className="font-heading text-xl font-semibold text-white">
          {title}
        </h2>
      </div>
    </div>
    <div className="p-6 sm:p-8">
      {children}
    </div>
  </Card>
);
