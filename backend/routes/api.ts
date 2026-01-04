import { Hono } from "hono";

import authRouter from "./auth.routes.ts";
import healthRouter from "./health.routes.ts";
import helloRouter from "./hello.routes.ts";
import usersRouter from "./users.routes.ts";

// API v1 routes
const v1 = new Hono().route("/", helloRouter).route("/", usersRouter);

// Main API router
const api = new Hono()
  .route("/", healthRouter) // Health check at /api/health (unversioned)
  .route("/auth", authRouter) // Auth at /api/auth/* (unversioned - Better Auth default)
  .route("/v1", v1); // Versioned routes at /api/v1/*

export type ApiType = typeof api;
export type ApiV1Type = typeof v1;

export default api;
