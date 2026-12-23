import { ShieldCheck } from "lucide-react";

export function AIDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-border bg-secondary/60 p-3 text-xs leading-relaxed text-muted-foreground">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <p>
        <span className="font-semibold text-foreground">AI Clinical Decision Support.</span>{" "}
        AI recommendations are intended to assist qualified healthcare professionals. Final clinical
        decisions remain under human supervision.
        {compact ? null : " All records shown in this environment are mock demonstration data, not real patient data."}
      </p>
    </div>
  );
}
