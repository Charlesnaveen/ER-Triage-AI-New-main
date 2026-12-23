import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, HeartPulse, Mail, ArrowLeft, ShieldCheck } from "lucide-react";
import { authService } from "@/services/authService";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <HeartPulse className="h-6 w-6 text-teal" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            ER TRIAGE AI
          </span>
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Reset Clinician Password
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
          Enter your registered hospital email address to receive recovery verification
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="card-clinical p-6 sm:p-8 space-y-6">
          {submitted ? (
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-low-soft text-low">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-foreground">Password Reset Link Dispatched</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                If an authorized staff account exists for <strong className="text-foreground">{email}</strong>,
                a secure password reset token has been sent with 15-minute validity.
              </p>
              <div className="pt-4 flex flex-col gap-2">
                <Link
                  to="/reset-password"
                  className="rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Proceed to Reset Password Form →
                </Link>
                <Link
                  to="/login"
                  className="rounded-lg border border-border py-2 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  Return to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Hospital Work Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border border-border bg-background pl-9 pr-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="doctor@hospital.org"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-secondary/70 p-3 text-[11px] text-muted-foreground leading-relaxed flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  For urgent emergency credential resets during trauma shift handover, contact Hospital IT Security Extension #4400.
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center rounded-lg bg-primary py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 shadow-sm transition disabled:opacity-50"
              >
                {loading ? "Sending instructions..." : "Send Reset Instructions"}
              </button>

              <div className="pt-2 text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back to Login</span>
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
