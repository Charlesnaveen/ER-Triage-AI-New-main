import { TrendingDown, TrendingUp, Minus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  unit,
  icon: Icon,
  trend,
  trendLabel,
  tone = "default",
}: {
  label: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  tone?: "default" | "critical" | "high" | "moderate" | "low" | "teal";
}) {
  const toneMap = {
    default: "bg-secondary text-primary",
    critical: "bg-critical-soft text-critical",
    high: "bg-high-soft text-high",
    moderate: "bg-moderate-soft text-foreground",
    low: "bg-low-soft text-low",
    teal: "bg-teal-soft text-teal",
  } as const;

  const TrendIcon = trend === undefined || trend === 0 ? Minus : trend > 0 ? TrendingUp : TrendingDown;

  return (
    <div className="card-clinical p-4 transition-shadow hover:shadow-raised">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-foreground">
            {value}
            {unit ? <span className="ml-1 text-base font-medium text-muted-foreground">{unit}</span> : null}
          </p>
        </div>
        <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-lg", toneMap[tone])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      {trendLabel ? (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <TrendIcon
            className={cn(
              "h-3.5 w-3.5",
              trend && trend > 0 ? "text-high" : trend && trend < 0 ? "text-low" : "",
            )}
            aria-hidden="true"
          />
          <span>{trendLabel}</span>
        </p>
      ) : null}
    </div>
  );
}
