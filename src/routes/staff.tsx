import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  PlusCircle,
  Search,
  Shield,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatusBadge } from "@/components/er/StatusBadge";
import { staff as seedStaff } from "@/lib/mock-data";
import type { StaffMember, Role } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/staff")({
  component: StaffPage,
});

function StaffPage() {
  const [staffList, setStaffList] = useState<StaffMember[]>(seedStaff);
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  const filteredStaff = staffList.filter((s) => {
    const matchesRole = roleFilter === "ALL" || s.role === roleFilter;
    const matchesSearch =
      search === "" ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const handleToggleStatus = (id: string, newStatus: StaffMember["status"]) => {
    setStaffList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus, lastActive: "just now" } : s)),
    );
    toast.success(`Staff status updated to ${newStatus}`);
  };

  return (
    <AppShell
      pageTitle="Emergency Department Staff Management"
      pageSubtitle={`Active physicians, triage nurses, and trauma team directory (${staffList.filter((s) => s.status === "Active").length} currently on duty)`}
      actions={
        <button
          onClick={() => toast.info("Shift handoff protocol initialized")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 shadow-sm transition"
        >
          <UserCheck className="h-4 w-4 text-teal" />
          <span>Shift Handoff Log</span>
        </button>
      }
    >
      {/* Search & Role Filter Toolbar */}
      <div className="card-clinical p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search clinician name, specialty, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-border bg-background pl-9 pr-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setRoleFilter("ALL")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              roleFilter === "ALL"
                ? "bg-foreground text-background font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            All Staff ({staffList.length})
          </button>
          <button
            onClick={() => setRoleFilter("doctor")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              roleFilter === "doctor"
                ? "bg-primary text-primary-foreground font-bold"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            Doctors ({staffList.filter((s) => s.role === "doctor").length})
          </button>
          <button
            onClick={() => setRoleFilter("nurse")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              roleFilter === "nurse"
                ? "bg-teal text-white font-bold"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            Nurses ({staffList.filter((s) => s.role === "nurse").length})
          </button>
          <button
            onClick={() => setRoleFilter("admin")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              roleFilter === "admin"
                ? "bg-secondary text-foreground font-bold"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            Admin ({staffList.filter((s) => s.role === "admin").length})
          </button>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map((member) => (
          <div key={member.id} className="card-clinical p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl font-bold text-sm uppercase ${
                    member.role === "doctor"
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : member.role === "nurse"
                        ? "bg-teal/10 text-teal border border-teal/20"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {member.role === "doctor" ? (
                    <Stethoscope className="h-5 w-5" />
                  ) : member.role === "nurse" ? (
                    <UserCheck className="h-5 w-5" />
                  ) : (
                    <Shield className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">{member.name}</h4>
                  <p className="text-xs text-muted-foreground">{member.department}</p>
                </div>
              </div>
              <StatusBadge status={member.status} />
            </div>

            <div className="space-y-1.5 text-xs text-muted-foreground pt-1 border-t border-border/50">
              <div className="flex items-center justify-between">
                <span>Staff ID:</span>
                <span className="font-mono text-foreground font-medium">{member.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Email:</span>
                <span className="text-foreground">{member.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Last Active:</span>
                <span className="text-foreground font-mono">{member.lastActive}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-border/50">
              <span className="text-[11px] font-semibold text-muted-foreground">Shift Status:</span>
              <select
                value={member.status}
                onChange={(e) =>
                  handleToggleStatus(member.id, e.target.value as StaffMember["status"])
                }
                className="rounded border border-border bg-secondary px-2 py-1 text-xs font-semibold text-foreground cursor-pointer"
              >
                <option value="Active">Active On-Duty</option>
                <option value="On Break">On Break</option>
                <option value="Off Duty">Off Duty</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
