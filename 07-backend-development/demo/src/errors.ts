import { z } from "zod";

export class AppError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}

export type ErrorBody = { error: { code: string; message: string } };

// One place decides what clients may see. Unknown errors reveal nothing.
export function toResponse(error: unknown): { status: number; body: ErrorBody } {
  if (error instanceof AppError) {
    return { status: error.status, body: { error: { code: error.code, message: error.message } } };
  }
  if (error instanceof z.ZodError) {
    const message = error.issues
      .map((i) => `${i.path.join(".") || "body"}: ${i.message}`)
      .join("; ");
    return { status: 400, body: { error: { code: "invalid_request", message } } };
  }
  const status = clientStatus(error);
  if (status) {
    return { status, body: { error: { code: "bad_request", message: "Request rejected" } } };
  }
  return { status: 500, body: { error: { code: "internal", message: "Internal server error" } } };
}

// Body parsers report their own 4xx statuses, for example invalid or oversized JSON.
function clientStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const status =
    "status" in error ? error.status : "statusCode" in error ? error.statusCode : undefined;
  return typeof status === "number" && status >= 400 && status < 500 ? status : undefined;
}
