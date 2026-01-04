# Full-Stack Hono Boilerplate

A production-ready full-stack boilerplate using **Bun**, **Hono**, **React**, and **Turso**.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Database](#database)
- [Authentication](#authentication)
- [API Development](#api-development)
- [Frontend Development](#frontend-development)
- [Security](#security)
- [Testing](#testing)
- [Deployment](#deployment)
- [Scripts Reference](#scripts-reference)

---

## Tech Stack

| Layer          | Technology                                  |
| -------------- | ------------------------------------------- |
| **Runtime**    | Bun                                         |
| **Backend**    | Hono                                        |
| **Frontend**   | React 19 + TanStack Router + TanStack Query |
| **Database**   | Turso (libSQL) + Drizzle ORM                |
| **Auth**       | Better Auth                                 |
| **Styling**    | Tailwind CSS v4                             |
| **Validation** | Zod v4                                      |
| **Linting**    | Biome (lint) + Prettier (format)            |
| **Testing**    | Vitest + Testing Library                    |

---

## Project Structure

```
full-stack-hono/
├── backend/                 # Backend source code
│   ├── config/              # Environment & app configuration
│   │   ├── env.ts           # Zod schema for env validation
│   │   └── index.ts         # Exported config object
│   ├── controllers/         # Route handlers (business logic)
│   ├── db/
│   │   ├── schema.ts        # Drizzle ORM schema (tables)
│   │   ├── index.ts         # Database client instance
│   │   └── migrations/      # Generated migrations
│   ├── lib/
│   │   ├── auth.ts          # Better Auth configuration
│   │   ├── errors.ts        # Custom AppError class
│   │   ├── error-handler.ts # Global error handler
│   │   ├── logger.ts        # Colored console logger
│   │   └── pagination.ts    # Pagination helper
│   ├── middleware/
│   │   ├── auth.middleware.ts      # Session validation
│   │   ├── logger.middleware.ts    # HTTP request logging + X-Request-ID
│   │   ├── ratelimit.middleware.ts # IP-based rate limiting (with cleanup)
│   │   └── security.middleware.ts  # Security headers + HSTS
│   ├── routes/
│   │   ├── index.ts         # Main app with middleware
│   │   ├── api.ts           # API route aggregator (versioned)
│   │   ├── auth.routes.ts   # Better Auth handler
│   │   ├── health.routes.ts # Health check endpoint
│   │   └── users.routes.ts  # User CRUD endpoints (paginated)
│   ├── services/            # Business logic services
│   ├── types/               # TypeScript types
│   ├── index.ts             # App export
│   └── server.ts            # Bun server entry (graceful shutdown)
├── frontend/                # Frontend source code
│   ├── components/          # Reusable UI components
│   ├── features/            # Feature-based modules
│   ├── hooks/               # Custom React hooks
│   ├── lib/
│   │   ├── auth-client.ts   # Better Auth React client (Magic Link)
│   │   └── rpc.ts           # Hono RPC client (api + client)
│   ├── pages/               # Page components
│   ├── router.tsx           # TanStack Router config
│   └── main.tsx             # App entry point
├── shared/                  # Shared types between frontend/backend
├── tests/                   # Test files
├── docs/                    # Documentation
├── .env.example             # Environment template
├── biome.json               # Biome linter config (lint only)
├── .prettierrc              # Prettier config (format + import sort)
├── drizzle.config.ts        # Drizzle Kit config
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript config
└── vite.config.ts           # Vite config
```

---

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) v1.0+
- [Turso CLI](https://docs.turso.tech/cli/installation) (for database)

### Installation

```bash
# Clone and install
git clone <repo-url>
cd full-stack-hono
bun install

# Setup environment
cp .env.example .env
# Edit .env with your values

# Setup database
turso auth login
turso db create your-app-name
turso db show your-app-name --url      # Copy to TURSO_DATABASE_URL
turso db tokens create your-app-name   # Copy to TURSO_AUTH_TOKEN

# Push schema to database
bun run db:push

# Start development
bun run dev
```

### Development URLs

| Service        | URL                       |
| -------------- | ------------------------- |
| Frontend       | http://localhost:3000     |
| Backend API    | http://localhost:3001/api |
| Drizzle Studio | http://localhost:4983     |

---

## Environment Variables

```bash
# ============================================================================
# SERVER
# ============================================================================
NODE_ENV=development          # development | production | test
PORT=3001                     # Backend port
APP_URL=                      # Production URL (required for prod)
BETTER_AUTH_URL=http://localhost:3001  # Auth base URL

# ============================================================================
# DATABASE - TURSO (Required)
# ============================================================================
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=eyJ...

# ============================================================================
# AUTHENTICATION (Required)
# ============================================================================
BETTER_AUTH_SECRET=your-32-char-secret  # openssl rand -base64 32

# ============================================================================
# EMAIL - RESEND (Required for production)
# ============================================================================
RESEND_API_KEY=re_xxxxxxxxxx            # Optional in dev (logs to console)
EMAIL_FROM=noreply@example.com

# ============================================================================
# OAUTH PROVIDERS (Optional)
# ============================================================================
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

### Environment Validation

All environment variables are validated at startup using Zod:

```typescript
// backend/config/env.ts
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  TURSO_DATABASE_URL: z.url(),
  TURSO_AUTH_TOKEN: z.string(),
  BETTER_AUTH_SECRET: z.string().min(32),
  // ...
});
```

> **Note:** If validation fails, the server will not start and will print the missing/invalid variables.

---

## Database

### Overview

- **Provider:** Turso (SQLite-compatible edge database)
- **ORM:** Drizzle ORM
- **Schema Location:** `backend/db/schema.ts`

### Schema

```typescript
// Tables: user, session, account, verification
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" }).default(false),
  image: text("image"),
  createdAt: integer("created_at", { mode: "timestamp" }),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
});
```

### Commands

```bash
bun run db:generate   # Generate migrations from schema changes
bun run db:migrate    # Run migrations
bun run db:push       # Push schema directly (dev only)
bun run db:studio     # Open Drizzle Studio GUI
```

### Usage

```typescript
import { eq } from "drizzle-orm";

import { db, schema } from "../db/index.ts";

// Query
const users = await db.query.user.findMany();

// Insert
await db.insert(schema.user).values({ id: "...", name: "John", email: "..." });

// Update
await db.update(schema.user).set({ name: "Jane" }).where(eq(schema.user.id, "..."));

// Delete
await db.delete(schema.user).where(eq(schema.user.id, "..."));
```

> **Note:** Turso free tier includes 100 databases and 5GB storage.

---

## Authentication

### Overview

- **Provider:** Better Auth
- **Methods:** Magic Link (email) + OAuth (Google)
- **Email Provider:** Resend
- **Session:** Cookie-based, 30-day expiry

### Backend Configuration

```typescript
// backend/lib/auth.ts
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "sqlite" }),
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        // Development: logs to console
        // Production: sends via Resend
      },
    }),
  ],
  socialProviders: {
    google: { clientId, clientSecret },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // 1 day
  },
});
```

### Frontend Usage

```typescript
import { authClient, signIn, signOut, useSession } from "../lib/auth-client";

// Sign in with Magic Link
await authClient.signIn.magicLink({ email, callbackURL: "/dashboard" });

// Sign in with OAuth
await signIn.social({ provider: "google", callbackURL: "/dashboard" });

// Sign out
await signOut();

// Get session (React hook)
const { data: session, isPending } = useSession();
if (session) {
  console.log(session.user.email);
}
```

### Protected Routes

```typescript
// Backend middleware
import { authMiddleware } from "../middleware/auth.middleware.ts";

app.get("/api/protected", authMiddleware, (c) => {
  const user = c.get("user");
  return c.json({ user });
});

// Frontend route guard
const dashboardRoute = createRoute({
  path: "/dashboard",
  component: Dashboard,
  beforeLoad: async () => {
    const session = await getSession();
    if (!session.data) {
      throw redirect({ to: "/login" });
    }
  },
});
```

### OAuth Setup

**Google:**

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create OAuth 2.0 Client ID
3. Add redirect URI: `{BETTER_AUTH_URL}/api/auth/callback/google`

### Email Setup (Resend)

1. Go to [Resend Dashboard](https://resend.com)
2. Create an API key
3. Verify your domain for production
4. Set `RESEND_API_KEY` and `EMAIL_FROM` in `.env`

> **Note:** In development, magic links are logged to the console. In production, emails are sent via Resend.

---

## API Versioning

### URL Structure

| Endpoint     | URL                     | Versioned |
| ------------ | ----------------------- | --------- |
| Health Check | `GET /api/health`       | No        |
| Auth         | `/api/auth/*`           | No        |
| Hello        | `GET /api/v1/hello`     | Yes       |
| Users        | `GET /api/v1/users`     | Yes       |
| User         | `GET /api/v1/users/:id` | Yes       |

### Health Check Response

```json
{
  "status": "healthy",
  "timestamp": "2026-01-03T12:00:00.000Z",
  "uptime": 3600,
  "latency": {
    "total": 5,
    "database": 3
  },
  "checks": {
    "database": "ok"
  }
}
```

### Adding Future API Versions

```typescript
// backend/routes/api.ts
const v2 = new Hono().route("/", newHelloRouter).route("/", newUsersRouter);

const api = new Hono().route("/", healthRouter).route("/auth", authRouter).route("/v1", v1).route("/v2", v2); // Add v2
```

---

## Pagination

### Overview

Built-in pagination helper for list endpoints.

### Usage

```typescript
import { paginate, paginationSchema } from "../lib/pagination.ts";

app.get("/users", zValidator("query", paginationSchema), async (c) => {
  const { page, limit } = c.req.valid("query");
  const users = await db.query.user.findMany();
  return c.json({ success: true, ...paginate(users, page, limit) });
});
```

### Request

```
GET /api/v1/users?page=2&limit=10
```

### Response

```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 2,
    "limit": 10,
    "total": 45,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": true
  }
}
```

### Available Functions

| Function               | Description                      |
| ---------------------- | -------------------------------- |
| `paginate()`           | Paginate in-memory array         |
| `paginateWithOffset()` | Paginate with total from DB      |
| `getOffset()`          | Calculate offset from page/limit |
| `paginationSchema`     | Zod schema for query params      |

---

## API Development

### Creating Endpoints

```typescript
// backend/routes/example.routes.ts
import { Hono } from "hono";

import { zValidator } from "@hono/zod-validator";
import { z } from "zod/v4";

import { authMiddleware } from "../middleware/auth.middleware.ts";

const exampleRouter = new Hono()
  // Public endpoint
  .get("/items", async (c) => {
    return c.json({ success: true, data: [] });
  })

  // Protected endpoint with validation
  .post(
    "/items",
    authMiddleware,
    zValidator(
      "json",
      z.object({
        name: z.string().min(1),
        price: z.number().positive(),
      })
    ),
    async (c) => {
      const body = c.req.valid("json");
      const user = c.get("user");
      // Create item...
      return c.json({ success: true, data: item }, 201);
    }
  );

export default exampleRouter;
```

### Registering Routes

```typescript
// backend/routes/api.ts
import exampleRouter from "./example.routes.ts";

const api = new Hono().route("/example", exampleRouter);

export default api;
export type ApiType = typeof api;
```

### Type-Safe Client (RPC)

```typescript
// Frontend
import { client } from "../lib/rpc";

// Full type inference from backend
const response = await client.example.items.$get();
const data = await response.json();

// POST with body
const response = await client.example.items.$post({
  json: { name: "Item", price: 99 },
});
```

### Error Handling

```typescript
import { AppError } from "../lib/errors.ts";

// Throw custom errors
throw AppError.badRequest("Invalid input");
throw AppError.unauthorized("Please login");
throw AppError.notFound("Item not found");
throw AppError.forbidden("Access denied");

// Errors are automatically caught and formatted:
// {
//   success: false,
//   error: {
//     message: "Invalid input",
//     code: "BAD_REQUEST",
//     requestId: "abc123"
//   }
// }
```

---

## Frontend Development

### Routing (TanStack Router)

```typescript
// frontend/router.tsx
import { createRoute, createRouter } from "@tanstack/react-router";

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
  beforeLoad: async () => {
    // Auth check
  },
});

const routeTree = rootRoute.addChildren([indexRoute, dashboardRoute]);

export const router = createRouter({ routeTree });
```

### Data Fetching (TanStack Query)

```typescript
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Query
const { data, isPending, error } = useQuery({
  queryKey: ["items"],
  queryFn: () => client.example.items.$get().then((r) => r.json()),
});

// Mutation
const queryClient = useQueryClient();
const mutation = useMutation({
  mutationFn: (data) => client.example.items.$post({ json: data }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["items"] });
  },
});
```

### Styling (Tailwind CSS v4)

```tsx
// Uses Tailwind CSS v4 with Vite plugin
<div className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-lg">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
</div>
```

---

## Security

### Middleware Stack

```
Request → Logger → Security Headers → CORS → Rate Limiter → Route Handler
```

### Security Headers

| Header                    | Value                                    | Purpose                    |
| ------------------------- | ---------------------------------------- | -------------------------- |
| X-Content-Type-Options    | nosniff                                  | Prevent MIME sniffing      |
| X-Frame-Options           | DENY                                     | Prevent clickjacking       |
| X-XSS-Protection          | 0                                        | Disabled (modern browsers) |
| Referrer-Policy           | strict-origin-when-cross-origin          | Control referrer info      |
| Permissions-Policy        | camera=(), microphone=(), geolocation=() | Disable features           |
| Strict-Transport-Security | max-age=31536000                         | HTTPS only (prod)          |

### Rate Limiting

```typescript
// Default: 100 requests per minute per IP
export const rateLimiter = createRateLimiter({
  windowMs: 60000, // 1 minute
  maxRequests: 100,
});

// Custom limiter for sensitive endpoints
const strictLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 10,
});

app.post("/api/auth/login", strictLimiter, authHandler);
```

### CORS Configuration

```typescript
// Development: localhost:3000, localhost:3001
// Production: APP_URL environment variable

cors({
  origin: config.corsOrigins,
  credentials: true, // Required for cookies
});
```

### Best Practices

1. **Secrets:** Never commit `.env` - use `.env.example` as template
2. **Validation:** Always validate input with Zod
3. **Auth:** Use `authMiddleware` for protected routes
4. **Errors:** Never expose stack traces in production
5. **HTTPS:** Always use HTTPS in production (HSTS enabled)

> **Note:** For production deployment, ensure `APP_URL` is set correctly for CORS to work.

---

## Testing

### Setup

```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    environment: "happy-dom",
    setupFiles: ["./tests/setup.ts"],
  },
});
```

### Running Tests

```bash
bun run test           # Run once
bun run test:watch     # Watch mode
bun run test:coverage  # With coverage
```

### Backend Tests

```typescript
// tests/backend/hello.test.ts
import { describe, expect, it } from "vitest";

import app from "../../backend/index";

describe("GET /api/hello", () => {
  it("returns hello message", async () => {
    const res = await app.request("/api/hello");
    expect(res.status).toBe(200);

    const json = await res.json();
    expect(json.success).toBe(true);
  });
});
```

### Frontend Tests

```typescript
// tests/frontend/home.test.tsx
import { render, screen } from "@testing-library/react";
import { Home } from "../../frontend/pages/Home";

describe("Home", () => {
  it("renders heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading")).toBeInTheDocument();
  });
});
```

---

## Deployment

### Production Build

```bash
bun run build
# Output:
#   dist/frontend/  - Static files
#   dist/backend/   - Compiled server

bun run start  # Start production server
```

### Docker

```bash
# Development
bun run docker:dev

# Production build
bun run docker:build
docker run -p 3000:3000 --env-file .env full-stack-hono
```

### Cloudflare Pages

Deploy frontend as static site:

```bash
bun run build:frontend
# Deploy dist/frontend to Cloudflare Pages
```

Backend must be deployed separately (VPS, Railway, Fly.io, etc.)

### Environment Checklist

- [ ] `NODE_ENV=production`
- [ ] `APP_URL` set to your domain
- [ ] `BETTER_AUTH_URL` set to your domain
- [ ] `BETTER_AUTH_SECRET` is unique and secure
- [ ] `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` configured
- [ ] OAuth redirect URIs updated to production domain

---

## Scripts Reference

| Script                 | Description                             |
| ---------------------- | --------------------------------------- |
| `bun run dev`          | Start frontend + backend in development |
| `bun run dev:frontend` | Start Vite dev server only              |
| `bun run dev:backend`  | Start backend with watch mode           |
| `bun run build`        | Build frontend + backend for production |
| `bun run start`        | Start production server                 |
| `bun run test`         | Run tests                               |
| `bun run lint`         | Check code with Biome                   |
| `bun run lint:fix`     | Fix linting issues                      |
| `bun run format`       | Format code with Prettier               |
| `bun run typecheck`    | TypeScript type checking                |
| `bun run db:generate`  | Generate Drizzle migrations             |
| `bun run db:migrate`   | Run migrations                          |
| `bun run db:push`      | Push schema to database                 |
| `bun run db:studio`    | Open Drizzle Studio                     |

---

## Notes

### Known Limitations

1. **Rate Limiter:** Uses in-memory Map with automatic cleanup (5-minute interval). For multi-instance deployments, use Redis.

2. **Magic Link:** In development, magic links are logged to console. In production, emails are sent via Resend.

3. **Bundle Size:** Frontend bundle is ~550KB gzipped. Consider code-splitting for larger apps.

4. **Local Database:** This boilerplate is configured for Turso cloud only. To use local SQLite, modify `backend/db/index.ts`.

### Recommended Additions

For production applications, consider adding:

- Admin dashboard
- API rate limiting per user (not just IP)
- Request logging to external service
- Error tracking (Sentry, etc.)
- Analytics
- CI/CD pipeline

---

## License

MIT
