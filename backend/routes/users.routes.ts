import type { AuthContext } from "../middleware/auth.middleware.ts";

import { Hono } from "hono";

import { zValidator } from "@hono/zod-validator";
import { eq } from "drizzle-orm";

import { db, schema } from "../db/index.ts";
import { paginate, paginationSchema } from "../lib/pagination.ts";
import { authMiddleware } from "../middleware/auth.middleware.ts";

const usersRouter = new Hono<AuthContext>()
  .get("/users", authMiddleware, zValidator("query", paginationSchema), async (c) => {
    const { page, limit } = c.req.valid("query");

    const users = await db.query.user.findMany({
      columns: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    return c.json({ success: true, ...paginate(users, page, limit) });
  })
  .get("/users/:id", authMiddleware, async (c) => {
    const id = c.req.param("id");
    const foundUser = await db.query.user.findFirst({
      where: eq(schema.user.id, id),
      columns: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    if (!foundUser) {
      return c.json({ success: false, error: "User not found" }, 404);
    }

    return c.json({ success: true, data: foundUser });
  });

export default usersRouter;
