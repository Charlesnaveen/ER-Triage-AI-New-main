import { apiRequest } from "./apiClient";
import type { Role } from "@/lib/types";

export const authService = {
  /** POST /api/auth/login */
  login: (email: string, password: string, role: Role) =>
    apiRequest<{ token: string; role: Role }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      fallback: { token: "mock.jwt.token", role },
    }),

  /** POST /api/auth/forgot-password */
  forgotPassword: (email: string) =>
    apiRequest<{ ok: boolean }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
      fallback: { ok: true },
    }),

  /** POST /api/auth/reset-password */
  resetPassword: (token: string, password: string) =>
    apiRequest<{ ok: boolean }>("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ token, password }),
      fallback: { ok: true },
    }),
};
