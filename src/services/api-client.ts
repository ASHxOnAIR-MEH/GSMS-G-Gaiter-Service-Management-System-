/**
 * API client abstraction.
 *
 * The mock layer is active by default (NEXT_PUBLIC_USE_MOCKS=true). When a real
 * backend is available, set NEXT_PUBLIC_USE_MOCKS=false and the same service
 * functions will route through `request()` to the live API — no UI changes
 * required. This keeps the frontend fully decoupled and backend-ready.
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
export const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS !== "false";

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

function buildUrl(path: string, params?: RequestOptions["params"]): string {
  const url = new URL(path.replace(/^\//, ""), BASE_URL.endsWith("/") ? BASE_URL : `${BASE_URL}/`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

/**
 * Thin fetch wrapper used once the backend is wired up. Reads the auth token
 * from localStorage (populated by the auth store) and attaches it.
 */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { params, headers, ...rest } = options;
  const token = typeof window !== "undefined" ? localStorage.getItem("gsms_token") : null;

  const res = await fetch(buildUrl(path, params), {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (!res.ok) {
    throw new ApiError(res.status, `Request failed: ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}
