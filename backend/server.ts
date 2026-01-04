import { config } from "./config/index.ts";
import app from "./index.ts";
import { log } from "./lib/logger.ts";

const server = Bun.serve({
  port: config.port,
  fetch: app.fetch,
});

log.info(`Server started`, {
  port: config.port,
  env: config.nodeEnv,
  url: `http://localhost:${config.port}`,
});

// Graceful shutdown
const shutdown = (signal: string) => {
  log.info(`${signal} received, shutting down gracefully...`);
  server.stop();
  process.exit(0);
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

if (config.isDev) {
  fetch("http://localhost:3000/__backend-reload").catch(() => {});
}
