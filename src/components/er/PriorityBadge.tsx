import { AlertOctagon, AlertTriangle, CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Priority } from "@/lib/types";

const map = {
  CRITICAL: {
    label: "Critical",
    className: "bg-critical text-critical-foreground border-critical",
    Icon: AlertOctagon,
  },
  HIGH: {
    label: "High",
    className: "bg-high text-high-foreground border-high",
    Icon: AlertTriangle,
  },
  MODERATE: {
    label: "Moderate",
    className: "bg-moderate text-moderate-foreground border-moderate",
    Icon: CircleAlert,
  },
  LOW: { label: "Low", className: "bg-low text-low-foreground border-low", Icon: CircleCheck },
} as const;

export function PriorityBadge({
  priority,
  size = "sm",
  className,
}: {
  priority: Priority;
  size?: "sm" | "md";
  className?: string;
}) {
  const { label, className: tone, Icon } = map[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-semibold uppercase tracking-wide",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-sm",
        tone,
        className,
      )}
    >
      <Icon aria-hidden="true" className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
      <span>{label}</span>
      <span className="sr-only"> priority</span>
    </span>
  );
}

export function PriorityDot({ priority }: { priority: Priority }) {
  const tone = {
    CRITICAL: "bg-critical",
    HIGH: "bg-high",
    MODERATE: "bg-moderate",
    LOW: "bg-low",
  }[priority];
  return <span aria-hidden="true" className={cn("inline-block h-2.5 w-2.5 rounded-full", tone)} />;
}
