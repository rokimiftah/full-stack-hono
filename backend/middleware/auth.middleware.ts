import type { Session, User } from "../db/schema.ts";
import type { Context, Next } from "hono";

import { auth } from "../lib/auth.ts";

export type AuthContext = {
  Variables: {
    user: User;
    session: Session;
  };
};

export const authMiddleware = async (c: Context, next: Next) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  c.set("user", session.user);
  c.set("session", session.session);

  await next();
};

export const optionalAuthMiddleware = async (c: Context, next: Next) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (session) {
    c.set("user", session.user);
    c.set("session", session.session);
  }

  await next();
};
