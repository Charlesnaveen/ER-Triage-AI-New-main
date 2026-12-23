/**
 * Thin REST client prepared for the Flask backend.
 * Every service falls back to mock data while the API is unavailable,
 * so the UI can be wired to real endpoints without further refactoring.
 */
export const API_BASE_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.["VITE_API_BASE_URL"]) || "/api";

export function getToken(): string | null {
  try {
    const raw = localStorage.getItem("er-triage-session");
    return raw ? (JSON.parse(raw).token as string) : null;
  } catch {
    return null;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { fallback: T },
): Promise<T> {
  const { fallback, ...init } = options;
  try {
    const token = getToken();
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init.headers ?? {}),
      },
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return (await res.json()) as T;
  } catch {
    // Backend not connected yet — serve deterministic mock data.
    await new Promise((r) => setTimeout(r, 120));
    return fallback;
  }
}
