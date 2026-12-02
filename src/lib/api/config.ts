export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || ""
).replace(/\/$/, "");

export function isExternalBackendConfigured(): boolean {
  return API_BASE_URL.length > 0;
}

export const API_ENDPOINTS = {
  tours: "/tours",
  tourBySlug: (slug: string) => `/tours/${encodeURIComponent(slug)}`,
  team: "/team",
  reviews: "/reviews",
  bookings: "/bookings",
  bookingById: (id: string) => `/bookings/${encodeURIComponent(id)}`,
  overview: "/overview",
  contact: "/contact",
  newsletter: "/newsletter",
  authLogin: "/auth/login",
  authSignup: "/auth/signup",
  authLogout: "/auth/logout",
  authMe: "/auth/me",
} as const;

/**
 * Resolves either an external backend endpoint (when NEXT_PUBLIC_API_BASE_URL is set)
 * or the built-in Next.js Route Handler (`/api/...`) so the frontend stays dynamic
 * right now and plugs straight into the real backend later.
 */
export function resolveApiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (API_BASE_URL) {
    return `${API_BASE_URL}${normalizedPath}`;
  }
  return `/api${normalizedPath}`;
}
