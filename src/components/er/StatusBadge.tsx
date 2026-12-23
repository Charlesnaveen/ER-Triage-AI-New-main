import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  Waiting: "bg-muted text-muted-foreground border-border",
  "In Treatment": "bg-teal-soft text-foreground border-teal",
  "Under Observation": "bg-accent text-accent-foreground border-border",
  Routed: "bg-low-soft text-foreground border-low",
  Discharged: "bg-secondary text-secondary-foreground border-border",
  Active: "bg-low-soft text-foreground border-low",
  "On Break": "bg-moderate-soft text-foreground border-moderate",
  "Off Duty": "bg-muted text-muted-foreground border-border",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        tones[status] ?? "bg-muted text-muted-foreground border-border",
        className,
      )}
    >
      {status}
    </span>
  );
}

export function ConnectionDot({ state }: { state: "connected" | "warning" | "offline" }) {
  const tone =
    state === "connected" ? "bg-low" : state === "warning" ? "bg-moderate" : "bg-critical";
  return (
    <span className="relative inline-flex h-2.5 w-2.5" aria-hidden="true">
      <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", tone)} />
      <span className={cn("relative inline-flex h-2.5 w-2.5 rounded-full", tone)} />
    </span>
  );
}
