import { useState, useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Bed,
  Bell,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  FileText,
  HeartPulse,
  Home,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PlusCircle,
  Radio,
  Search,
  Settings,
  Shield,
  Sun,
  User,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useERStore } from "@/lib/er-store";
import { priorityCounts } from "@/lib/mock-data";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { AIDisclaimer } from "@/components/er/AIDisclaimer";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

interface NavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  badge?: number | string;
  badgeTone?: "critical" | "high" | "teal" | "default";
}

export function AppShell({
  children,
  pageTitle,
  pageSubtitle,
  actions,
}: {
  children: ReactNode;
  pageTitle?: string;
  pageSubtitle?: string;
  actions?: ReactNode;
}) {
  const { user, logout, setRole } = useAuth();
  const { patients, alerts, acknowledgeAlert } = useERStore();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [alertsDrawerOpen, setAlertsDrawerOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setCurrentTime(
        d.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged);
  const criticalAlertsCount = unacknowledgedAlerts.filter((a) => a.category === "CRITICAL").length;
  const counts = priorityCounts(patients);

  const navSections: { title: string; items: NavItem[] }[] = [
    {
      title: "Clinical Core",
      items: [
        { label: "Overview Dashboard", to: "/dashboard", icon: LayoutDashboard },
        {
          label: "Live Patient Queue",
          to: "/queue",
          icon: Activity,
          badge: patients.length,
          badgeTone: "default",
        },
        { label: "New Triage Admission", to: "/register", icon: PlusCircle },
        { label: "AI Triage & Decision", to: "/triage", icon: Cpu },
        { label: "Vital Telemetry Stream", to: "/vitals", icon: HeartPulse },
        {
          label: "Active Alerts",
          to: "/alerts",
          icon: Bell,
          badge: unacknowledgedAlerts.length > 0 ? unacknowledgedAlerts.length : undefined,
          badgeTone: criticalAlertsCount > 0 ? "critical" : "high",
        },
      ],
    },
    {
      title: "Hospital Operations",
      items: [
        { label: "Ward & Bed Routing", to: "/routing", icon: Bed },
        { label: "Waiting Time Analytics", to: "/wait-times", icon: Clock },
      ],
    },
    {
      title: "Intelligence & Admin",
      items: [
        { label: "ER Operations Analytics", to: "/analytics", icon: Layers },
        { label: "AI Model Benchmarks", to: "/ai-performance", icon: Zap },
        { label: "Staff On-Duty", to: "/staff", icon: Users },
        { label: "System & IoT Config", to: "/settings", icon: Settings },
        { label: "Clinician Profile", to: "/profile", icon: User },
      ],
    },
  ];

  const handleToggleDark = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleSwitchRole = (role: Role) => {
    setRole(role);
    setRoleDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans antialiased">
      {/* Top Clinical Header */}
      <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-border bg-card/95 px-3 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-foreground hover:bg-accent md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <HeartPulse className="h-5 w-5 text-teal" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-foreground flex items-center gap-1.5">
                ER TRIAGE AI
                <span className="rounded bg-teal/15 px-1.5 py-0.2 text-[10px] font-semibold text-teal uppercase">
                  v2.4 Live
                </span>
              </span>
              <span className="text-[10px] text-muted-foreground hidden sm:inline">
                Clinical Decision Support System
              </span>
            </div>
          </Link>
        </div>

        {/* Live Hospital Status Ticker & Sensor Gateway */}
        <div className="hidden lg:flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-low opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-low"></span>
            </span>
            <span className="font-medium text-foreground">ESP32 Gateway:</span>
            <span className="text-muted-foreground">Online (Port 8883)</span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1">
            <Cpu className="h-3.5 w-3.5 text-primary" />
            <span className="font-medium text-foreground">AI Latency:</span>
            <span className="text-muted-foreground">820 ms</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-foreground" />
            <span className="font-mono font-semibold tabular-nums text-foreground">{currentTime}</span>
          </div>
        </div>

        {/* Right Actions: Quick Triage, Alert Trigger, Dark Mode, Profile */}
        <div className="flex items-center gap-2">
          <Link
            to="/register"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            <PlusCircle className="h-4 w-4 text-teal" />
            <span>+ Triage Patient</span>
          </Link>

          {/* Alerts Bell Drawer Button */}
          <button
            type="button"
            onClick={() => setAlertsDrawerOpen(true)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition hover:bg-secondary"
            aria-label="Open emergency alerts drawer"
          >
            <Bell className="h-4 w-4" />
            {unacknowledgedAlerts.length > 0 && (
              <span
                className={cn(
                  "absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold text-white",
                  criticalAlertsCount > 0 ? "bg-critical animate-pulse" : "bg-high",
                )}
              >
                {unacknowledgedAlerts.length}
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={handleToggleDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Clinician Role Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary/80 px-2.5 py-1.5 text-xs font-medium text-foreground transition hover:bg-accent"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground uppercase">
                {user ? user.name.slice(0, 2) : "EM"}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="font-semibold leading-tight">{user?.name || "Dr. Meera Nair"}</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {user?.role || "doctor"} • {user?.department || "Emergency"}
                </span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl z-50 animate-in fade-in zoom-in-95">
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                  Switch Active Role (Demo)
                </div>
                <div className="space-y-1">
                  {(["doctor", "nurse", "admin"] as Role[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => handleSwitchRole(r)}
                      className={cn(
                        "w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium transition",
                        user?.role === r
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-secondary text-foreground",
                      )}
                    >
                      <span className="capitalize">{r === "doctor" ? "Doctor (Attending)" : r === "nurse" ? "Triage Nurse" : "Admin / IT"}</span>
                      {user?.role === r && <CheckCircle2 className="h-3.5 w-3.5 text-teal" />}
                    </button>
                  ))}
                </div>

                <div className="my-1.5 border-t border-border" />
                <Link
                  to="/profile"
                  onClick={() => setRoleDropdownOpen(false)}
                  className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  <User className="h-3.5 w-3.5" />
                  <span>Clinician Profile</span>
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setRoleDropdownOpen(false)}
                  className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  <Settings className="h-3.5 w-3.5" />
                  <span>System Settings</span>
                </Link>
                <div className="my-1.5 border-t border-border" />
                <button
                  onClick={() => {
                    logout();
                    setRoleDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main App Body with Sidebar & Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Backdrop for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-sidebar text-sidebar-foreground transition-transform duration-300 md:static md:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {/* Mobile close */}
          <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-4 md:hidden">
            <span className="text-xs font-bold uppercase tracking-wider text-sidebar-foreground/70">
              Navigation Menu
            </span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded p-1 text-sidebar-foreground/70 hover:bg-sidebar-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 overflow-y-auto p-3 space-y-6 scrollbar-thin">
            {navSections.map((section) => (
              <div key={section.title}>
                <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-sidebar-foreground/50">
                  {section.title}
                </div>
                <div className="mt-1 space-y-0.5">
                  {section.items.map((item) => {
                    const active = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to + "/"));
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          "group flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-all",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold shadow-sm border border-sidebar-border"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0 transition-colors",
                              active ? "text-sidebar-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground",
                            )}
                          />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge !== undefined && (
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                              item.badgeTone === "critical"
                                ? "bg-critical text-critical-foreground animate-pulse"
                                : item.badgeTone === "high"
                                  ? "bg-high text-high-foreground"
                                  : "bg-sidebar-border text-sidebar-foreground/80",
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Priority Status Strip on Sidebar Footer */}
          <div className="border-t border-sidebar-border bg-sidebar-accent/30 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-sidebar-foreground/60 mb-2">
              Current Patient Caseload ({patients.length})
            </div>
            <div className="grid grid-cols-4 gap-1 text-center">
              <div className="rounded bg-critical/20 p-1 border border-critical/30">
                <div className="text-[10px] font-bold text-critical uppercase">Crit</div>
                <div className="text-xs font-extrabold text-critical">{counts.CRITICAL}</div>
              </div>
              <div className="rounded bg-high/20 p-1 border border-high/30">
                <div className="text-[10px] font-bold text-high uppercase">High</div>
                <div className="text-xs font-extrabold text-high">{counts.HIGH}</div>
              </div>
              <div className="rounded bg-moderate/20 p-1 border border-moderate/30">
                <div className="text-[10px] font-bold text-moderate uppercase">Mod</div>
                <div className="text-xs font-extrabold text-moderate">{counts.MODERATE}</div>
              </div>
              <div className="rounded bg-low/20 p-1 border border-low/30">
                <div className="text-[10px] font-bold text-low uppercase">Low</div>
                <div className="text-xs font-extrabold text-low">{counts.LOW}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-background p-3 sm:p-5 md:p-6 lg:p-8 space-y-5 pb-24 md:pb-8">
          {/* Optional page header banner */}
          {(pageTitle || actions) && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{pageTitle}</h1>
                {pageSubtitle && (
                  <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">{pageSubtitle}</p>
                )}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
            </div>
          )}

          {children}

          {/* Clinical Disclaimer footer */}
          <div className="pt-6">
            <AIDisclaimer compact />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 flex h-16 items-center justify-around border-t border-border bg-card/95 px-2 py-1 backdrop-blur md:hidden shadow-lg supports-[backdrop-filter]:bg-card/85">
        <Link
          to="/dashboard"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 px-2.5 text-[10px] font-medium transition",
            currentPath === "/dashboard"
              ? "text-primary font-bold"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <LayoutDashboard className="h-4 w-4" />
          <span>Home</span>
        </Link>

        <Link
          to="/queue"
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 px-2.5 text-[10px] font-medium transition",
            currentPath.startsWith("/queue")
              ? "text-primary font-bold"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Activity className="h-4 w-4" />
          <span>Queue</span>
          {patients.length > 0 && (
            <span className="absolute 1 top-0.5 right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-secondary text-[9px] font-bold">
              {patients.length}
            </span>
          )}
        </Link>

        <Link
          to="/register"
          className="flex flex-col items-center justify-center -mt-4"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition active:scale-95">
            <PlusCircle className="h-5 w-5 text-teal" />
          </div>
          <span className="text-[10px] font-bold text-primary mt-0.5">Triage</span>
        </Link>

        <Link
          to="/vitals"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 px-2.5 text-[10px] font-medium transition",
            currentPath.startsWith("/vitals")
              ? "text-primary font-bold"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <HeartPulse className="h-4 w-4" />
          <span>Vitals</span>
        </Link>

        <Link
          to="/alerts"
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 px-2.5 text-[10px] font-medium transition",
            currentPath.startsWith("/alerts")
              ? "text-primary font-bold"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Bell className="h-4 w-4" />
          <span>Alerts</span>
          {unacknowledgedAlerts.length > 0 && (
            <span
              className={cn(
                "absolute top-0.5 right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-0.5 text-[9px] font-bold text-white",
                criticalAlertsCount > 0 ? "bg-critical animate-pulse" : "bg-high",
              )}
            >
              {unacknowledgedAlerts.length}
            </span>
          )}
        </Link>
      </nav>

      {/* Emergency Alerts Drawer */}
      {alertsDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-md bg-card border-l border-border h-full flex flex-col shadow-2xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between border-b border-border p-4 bg-secondary/40">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-critical" />
                <h2 className="text-base font-bold text-foreground">Emergency Alerts Feed</h2>
              </div>
              <button
                onClick={() => setAlertsDrawerOpen(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {alerts.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-low mb-2" />
                  <p className="text-sm">All alerts clear. No active emergencies.</p>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      "rounded-lg border p-3.5 transition",
                      alert.acknowledged
                        ? "bg-secondary/40 border-border opacity-70"
                        : alert.category === "CRITICAL"
                          ? "bg-critical-soft/50 border-critical/40"
                          : "bg-high-soft/50 border-high/40",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[10px] font-bold uppercase",
                          alert.category === "CRITICAL"
                            ? "bg-critical text-critical-foreground"
                            : "bg-high text-high-foreground",
                        )}
                      >
                        {alert.category}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">{alert.time}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-foreground">{alert.title}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
                      {alert.description}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-border/50">
                      {alert.patientId && (
                        <Link
                          to="/patients/$id"
                          params={{ id: alert.patientId }}
                          onClick={() => setAlertsDrawerOpen(false)}
                          className="text-[11px] font-medium text-primary hover:underline"
                        >
                          View {alert.patientId} →
                        </Link>
                      )}
                      {!alert.acknowledged && (
                        <button
                          type="button"
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="rounded bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary hover:bg-primary/20 transition"
                        >
                          Acknowledge
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-border p-3 bg-secondary/30">
              <Link
                to="/alerts"
                onClick={() => setAlertsDrawerOpen(false)}
                className="block w-full text-center rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition"
              >
                Go to Full Alerts Management Center
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
