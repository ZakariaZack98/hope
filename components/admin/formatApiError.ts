/**
 * ফাইল: components/admin/formatApiError.ts
 * বিবরণ: অ্যাডমিন API এরর পেলোড থেকে মানুষের পাঠযোগ্য নিরাপদ এরর মেসেজ তৈরি করে।
 */
const KNOWN_ERROR_MESSAGES: Record<string, string> = {
  BATCH_FULL: "This batch has reached its maximum capacity.",
  BATCH_ARCHIVED: "This action is not allowed for an archived batch.",
  CERTIFICATE_ALREADY_ISSUED: "An active certificate has already been issued for this student in this batch.",
  ALREADY_REVOKED: "This certificate has already been revoked.",
  CODE_COLLISION: "Generated certificate code collided with an existing record. Please try again.",
  INVALID_ID: "The provided record ID is invalid.",
  INVALID_ORIGIN: "Request blocked due to invalid origin. Please refresh and try again.",
  INVALID_JSON: "The request body could not be read. Please try again.",
  NOTICE_ARCHIVED: "Archived notices cannot be modified.",
  UNAUTHORIZED: "Your session has expired. Please sign in again.",
  FORBIDDEN: "You do not have permission to perform this action.",
  NOT_FOUND: "The requested record could not be found.",
  TOO_MANY_REQUESTS: "Too many requests. Please wait a moment and try again.",
  VALIDATION_ERROR: "Please check the highlighted input fields and try again.",
  INTERNAL_SERVER_ERROR: "Something went wrong on the server. Please try again.",
};

function formatFieldLabel(key: string): string {
  return key
    .replace(/\./g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (ch) => ch.toUpperCase());
}

/**
 * Extracts a concise, user-friendly error message from an API error payload
 * without exposing stack traces or internal database errors.
 */
export function formatApiError(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") {
    return fallback;
  }

  const data = payload as {
    error?: unknown;
    message?: unknown;
    fieldErrors?: unknown;
    formErrors?: unknown;
    details?: unknown;
    issues?: unknown;
  };

  if (typeof data.message === "string" && data.message.trim().length > 0) {
    return data.message.trim();
  }

  const parts: string[] = [];

  // Extract concise messages from Zod flatten().fieldErrors
  if (data.fieldErrors && typeof data.fieldErrors === "object" && !Array.isArray(data.fieldErrors)) {
    for (const [field, messages] of Object.entries(data.fieldErrors as Record<string, unknown>)) {
      if (Array.isArray(messages)) {
        const first = messages.find((m): m is string => typeof m === "string" && m.trim().length > 0);
        if (first) {
          parts.push(`${formatFieldLabel(field)}: ${first.trim()}`);
        }
      }
    }
  }

  // Extract concise messages from Zod flatten().formErrors (e.g. .strict() unrecognized keys)
  if (parts.length === 0 && Array.isArray(data.formErrors)) {
    for (const msg of data.formErrors) {
      if (typeof msg === "string" && msg.trim().length > 0) {
        parts.push(msg.trim());
      }
    }
  }

  // Extract concise messages from Zod issues array if present
  if (parts.length === 0 && Array.isArray(data.issues)) {
    for (const issue of data.issues) {
      if (issue && typeof issue === "object") {
        const msg = (issue as { message?: unknown }).message;
        const path = (issue as { path?: unknown }).path;
        if (typeof msg === "string" && msg.trim().length > 0) {
          const pathLabel =
            Array.isArray(path) && path.length > 0
              ? `${formatFieldLabel(path.join("."))}: `
              : "";
          parts.push(`${pathLabel}${msg.trim()}`);
        }
      }
    }
  }

  // Extract concise messages from Zod format() details object (_errors)
  if (parts.length === 0 && data.details && typeof data.details === "object" && !Array.isArray(data.details)) {
    const collect = (obj: Record<string, unknown>, prefix = "") => {
      for (const [key, val] of Object.entries(obj)) {
        if (key === "_errors" && Array.isArray(val)) {
          for (const msg of val) {
            if (typeof msg === "string" && msg.trim().length > 0) {
              parts.push(prefix ? `${formatFieldLabel(prefix)}: ${msg.trim()}` : msg.trim());
            }
          }
        } else if (val && typeof val === "object" && !Array.isArray(val)) {
          collect(val as Record<string, unknown>, prefix ? `${prefix}.${key}` : key);
        }
      }
    };
    collect(data.details as Record<string, unknown>);
  }

  if (parts.length > 0) {
    return parts.slice(0, 3).join(" · ");
  }

  if (typeof data.error === "string" && data.error.trim().length > 0) {
    const code = data.error.trim();
    return KNOWN_ERROR_MESSAGES[code] ?? code;
  }

  return fallback;
}
