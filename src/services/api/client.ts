import { env } from "@/utils/env";

const REQUEST_TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiClient<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const headers = new Headers(init?.headers);
  const isFormData =
    typeof FormData !== "undefined" && init?.body instanceof FormData;
  const controller = init?.signal ? null : new AbortController();
  const timeoutId = controller
    ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    : null;

  if (!isFormData) {
    headers.set("Content-Type", "application/json");
  }

  try {
    const response = await fetch(`${env.apiBaseUrl}${path}`, {
      ...init,
      headers,
      cache: "no-store",
      signal: init?.signal ?? controller?.signal,
    });

    if (!response.ok) {
      let message = "Request failed";
      const clonedResponse = response.clone();

      try {
        const errorPayload = (await response.json()) as { message?: string };
        message = errorPayload.message ?? message;
      } catch {
        const fallbackMessage = await clonedResponse.text();
        message = fallbackMessage || message;
      }

      throw new ApiError(message, response.status);
    }

    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(
        "The request took too long. Please try again in a moment.",
        504,
      );
    }

    throw new ApiError(
      "Could not connect to the server. Check your deployed backend URL and try again.",
      503,
    );
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
}
