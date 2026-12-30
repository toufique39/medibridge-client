
import { authClient } from "./auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000";

interface ApiErrorResponse {
  message?: string;
  success?: boolean;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error(
      "Authentication required. Please sign in again."
    );
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,

    cache: "no-store",

    headers: {
      ...(options.body
        ? { "Content-Type": "application/json" }
        : {}),

      ...options.headers,

      Authorization: `Bearer ${data.token}`,
    },
  });

  const result = await response.json() as T & ApiErrorResponse;

  if (!response.ok) {
    throw new Error(
      result.message || "API request failed."
    );
  }

  return result;
}

// Public API Request
export async function publicApiRequest<T>(
  path: string
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: "GET",
    cache: "no-store",
  });

  const result = await response.json() as T & ApiErrorResponse;

  if (!response.ok) {
    throw new Error(
      result.message || "Unable to load data."
    );
  }

  return result;
}
