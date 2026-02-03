import { Button } from "@/components/ui/button";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

// Healthcare-specific button variants built on the design system

interface HeroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

export const HeroButton = forwardRef<HTMLButtonElement, HeroButtonProps>(
  ({ className, children, size = "lg", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn(
          "gradient-primary shadow-medium hover:shadow-soft focus-visible-ring touch-target",
          "font-semibold transition-all duration-200",
          {
            "h-12 px-8 text-base": size === "lg",
            "h-10 px-6 text-sm": size === "md", 
            "h-8 px-4 text-sm": size === "sm",
          },
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

interface SecondaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

export const SecondaryButton = forwardRef<HTMLButtonElement, SecondaryButtonProps>(
  ({ className, children, size = "md", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant="outline"
        className={cn(
          "border-primary text-primary hover:bg-primary hover:text-primary-foreground focus-visible-ring touch-target",
          "font-medium transition-all duration-200",
          {
            "h-12 px-8 text-base": size === "lg",
            "h-10 px-6 text-sm": size === "md",
            "h-8 px-4 text-sm": size === "sm",
          },
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

interface BackButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

export const BackButton = forwardRef<HTMLButtonElement, BackButtonProps>(
  ({ className, children, size = "md", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant="outline"
        className={cn(
          "border-border text-muted-foreground hover:bg-muted hover:text-foreground focus-visible-ring touch-target",
          "font-medium transition-all duration-200",
          {
            "h-12 px-8 text-base": size === "lg",
            "h-10 px-6 text-base": size === "md",
            "h-8 px-4 text-sm": size === "sm",
          },
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

interface RadioCardProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  selected?: boolean;
  description?: string;
  disabled?: boolean;
}

export const RadioCard = forwardRef<HTMLButtonElement, RadioCardProps>(
  ({ className, children, selected, description, disabled, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant="ghost"
        disabled={disabled}
        className={cn(
          "h-auto min-h-[48px] w-full justify-between p-3 sm:p-4 text-left touch-target",
          "border-2 rounded-lg transition-all duration-200 focus-visible-ring",
          "whitespace-normal",
          selected
            ? "border-secondary bg-secondary/10 shadow-soft"
            : "border-border hover:border-secondary/30 hover:bg-muted/50",
          disabled && "opacity-50 cursor-not-allowed hover:border-border hover:bg-transparent",
          className
        )}
        {...props}
      >
        <div className="flex-1 min-w-0 pr-8">
          <div className="font-medium text-foreground leading-snug break-words whitespace-normal">{children}</div>
          {description && (
            <div className="text-xs sm:text-sm text-muted-foreground mt-1 leading-snug break-words">
              {description}
            </div>
          )}
        </div>
        <div className={cn(
          "w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center self-start mt-0.5",
          selected 
            ? "border-secondary bg-secondary"
            : "border-border"
        )}>
          {selected && (
            <div className="w-2.5 h-2.5 bg-white rounded-full" />
          )}
        </div>
      </Button>
    );
  }
);

RadioCard.displayName = "RadioCard";
HeroButton.displayName = "HeroButton";
SecondaryButton.displayName = "SecondaryButton";
BackButton.displayName = "BackButton";