import type { Context, Next } from "hono";

import { log } from "../lib/logger.ts";

export const logger = async (c: Context, next: Next) => {
  const start = Date.now();
  const requestId = crypto.randomUUID().slice(0, 8);

  c.set("requestId", requestId);

  await next();

  // Add request ID to response header for tracing
  c.res.headers.set("X-Request-ID", requestId);

  const duration = Date.now() - start;
  const status = c.res.status;

  log.http(c.req.method, c.req.path, status, duration, {
    requestId,
    userAgent: c.req.header("user-agent")?.slice(0, 50),
  });
};
