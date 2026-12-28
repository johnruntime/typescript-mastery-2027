import { randomUUID } from "node:crypto";
import type { ErrorRequestHandler, RequestHandler } from "express";
import { toResponse } from "../errors.ts";

export interface Logger {
  info(data: object, message: string): void;
  error(data: object, message: string): void;
}

export const requestLogger =
  (logger: Logger): RequestHandler =>
  (req, res, next) => {
    const requestId = randomUUID();
    const started = performance.now();
    res.setHeader("x-request-id", requestId);
    res.on("finish", () => {
      // Log the path only: query strings can carry tokens.
      logger.info(
        {
          requestId,
          method: req.method,
          path: req.path,
          status: res.statusCode,
          ms: Math.round(performance.now() - started),
        },
        "request",
      );
    });
    next();
  };

export const errorHandler =
  (logger: Logger): ErrorRequestHandler =>
  (error, _req, res, next) => {
    if (res.headersSent) {
      next(error);
      return;
    }
    const { status, body } = toResponse(error);
    if (status >= 500) logger.error({ err: error }, "unhandled error");
    res.status(status).json(body);
  };
