import { Hono } from "hono";

import { auth } from "../lib/auth.ts";

const authRouter = new Hono();

authRouter.on(["POST", "GET"], "/*", (c) => {
  return auth.handler(c.req.raw);
});

export default authRouter;
