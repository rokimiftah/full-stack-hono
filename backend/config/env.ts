import { z } from "zod/v4";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(3001),
  APP_URL: z.url().optional(),
  TURSO_DATABASE_URL: z.url(),
  TURSO_AUTH_TOKEN: z.string(),
  BETTER_AUTH_SECRET: z.string().min(32).default("development-secret-key-minimum-32-characters"),
  BETTER_AUTH_URL: z.url().default("http://localhost:3001"),
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().default("noreply@example.com"),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
  const result = envSchema.safeParse({
    NODE_ENV: Bun.env.NODE_ENV,
    PORT: Bun.env.PORT,
    APP_URL: Bun.env.APP_URL,
    TURSO_DATABASE_URL: Bun.env.TURSO_DATABASE_URL,
    TURSO_AUTH_TOKEN: Bun.env.TURSO_AUTH_TOKEN,
    BETTER_AUTH_SECRET: Bun.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: Bun.env.BETTER_AUTH_URL,
    RESEND_API_KEY: Bun.env.RESEND_API_KEY,
    EMAIL_FROM: Bun.env.EMAIL_FROM,
    GOOGLE_CLIENT_ID: Bun.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: Bun.env.GOOGLE_CLIENT_SECRET,
  });

  if (!result.success) {
    console.error("Invalid environment variables:");
    console.error(z.prettifyError(result.error));
    throw new Error("Invalid environment variables");
  }

  return result.data;
}

export const env = validateEnv();
