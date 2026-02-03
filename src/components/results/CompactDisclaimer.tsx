import { AlertCircle } from "lucide-react";

export const CompactDisclaimer = () => {
  return (
    <div className="mb-8 p-4 bg-muted/30 border rounded-lg">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
        <div className="text-sm text-muted-foreground space-y-1">
          <p>
            <strong>Please note:</strong> This guide is for learning only. It's not legal or medical advice.
          </p>
          <p>
            We don't apply for benefits on your behalf. Always check with official sources. Every family's situation is different.
          </p>
        </div>
      </div>
    </div>
  );
};
