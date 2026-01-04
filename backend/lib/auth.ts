import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";
import { Resend } from "resend";

import { config } from "../config/index.ts";
import { db } from "../db/index.ts";
import { log } from "./logger.ts";

const resend = config.resend.apiKey ? new Resend(config.resend.apiKey) : null;

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),
  baseURL: config.betterAuthUrl,
  secret: config.betterAuthSecret,
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        if (!resend) {
          // Development: log magic link to console
          log.info(`Magic link for ${email}: ${url}`);
          return;
        }

        await resend.emails.send({
          from: config.resend.from,
          to: email,
          subject: "Sign in to your account",
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h1 style="color: #333;">Sign in to your account</h1>
              <p style="color: #666; font-size: 16px;">
                Click the button below to sign in. This link will expire in 10 minutes.
              </p>
              <a href="${url}" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 16px 0;">
                Sign In
              </a>
              <p style="color: #999; font-size: 14px;">
                If you didn't request this email, you can safely ignore it.
              </p>
            </div>
          `,
        });
      },
    }),
  ],
  socialProviders: {
    ...(config.oauth.google.clientId && config.oauth.google.clientSecret
      ? {
          google: {
            clientId: config.oauth.google.clientId,
            clientSecret: config.oauth.google.clientSecret,
          },
        }
      : {}),
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // 1 day
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5, // 5 minutes
    },
  },
  trustedOrigins: config.corsOrigins,
});

export type Auth = typeof auth;
