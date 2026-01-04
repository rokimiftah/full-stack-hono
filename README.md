<div align="center">

# Full-Stack Hono Boilerplate

[![Bun](https://img.shields.io/badge/Bun-1.0+-black?logo=bun&logoColor=white&style=for-the-badge)](https://bun.sh)
[![Hono](https://img.shields.io/badge/Hono-4.0+-E36002?logo=hono&logoColor=white&style=for-the-badge)](https://hono.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=for-the-badge)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white&style=for-the-badge)](https://www.typescriptlang.org)
[![Turso](https://img.shields.io/badge/Turso-SQLite-4FF8D2?logo=turso&logoColor=black&style=for-the-badge)](https://turso.tech)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

A **production-ready**, **type-safe**, **full-stack** boilerplate for building modern web applications with Bun, Hono, React, and Turso.

</div>

---

## Features

### Backend

- **[Hono](https://hono.dev)** - Ultra-fast web framework for the edge
- **[Drizzle ORM](https://orm.drizzle.team)** - Type-safe SQL ORM
- **[Turso](https://turso.tech)** - SQLite for production (edge-compatible)
- **[Better Auth](https://better-auth.com)** - Authentication with OAuth support
- **[Zod v4](https://zod.dev)** - Runtime validation with static type inference
- **Custom Middleware** - Logger, rate limiter, security headers
- **Type-Safe RPC** - End-to-end type safety with Hono Client

### Frontend

- **[React 19](https://react.dev)** - Latest React with concurrent features
- **[TanStack Router](https://tanstack.com/router)** - Type-safe routing
- **[TanStack Query](https://tanstack.com/query)** - Powerful data fetching
- **[Tailwind CSS v4](https://tailwindcss.com)** - Utility-first CSS
- **[Vite](https://vitejs.dev)** - Lightning fast HMR

### Developer Experience

- **[Biome](https://biomejs.dev)** - Fast linter & formatter (replaces ESLint + Prettier)
- **[Vitest](https://vitest.dev)** - Blazing fast unit testing
- **[TypeScript](https://www.typescriptlang.org)** - Full type safety
- **Hot Reload** - Backend & frontend hot reloading

---

## Tech Stack

| Category          | Technology                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Runtime**       | ![Bun](https://img.shields.io/badge/-Bun-black?logo=bun&logoColor=white)                                                                                                  |
| **Backend**       | ![Hono](https://img.shields.io/badge/-Hono-E36002?logo=hono&logoColor=white)                                                                                              |
| **Frontend**      | ![React](https://img.shields.io/badge/-React_19-61DAFB?logo=react&logoColor=black)                                                                                        |
| **Database**      | ![Turso](https://img.shields.io/badge/-Turso-4FF8D2?logo=turso&logoColor=black) ![Drizzle](https://img.shields.io/badge/-Drizzle_ORM-C5F74F?logo=drizzle&logoColor=black) |
| **Auth**          | ![Better Auth](https://img.shields.io/badge/-Better_Auth-000000?logoColor=white)                                                                                          |
| **Styling**       | ![Tailwind](https://img.shields.io/badge/-Tailwind_v4-06B6D4?logo=tailwindcss&logoColor=white)                                                                            |
| **Validation**    | ![Zod](https://img.shields.io/badge/-Zod_v4-3E67B1?logo=zod&logoColor=white)                                                                                              |
| **Routing**       | ![TanStack](https://img.shields.io/badge/-TanStack_Router-FF4154?logo=reactquery&logoColor=white)                                                                         |
| **Data Fetching** | ![TanStack](https://img.shields.io/badge/-TanStack_Query-FF4154?logo=reactquery&logoColor=white)                                                                          |
| **Linting**       | ![Biome](https://img.shields.io/badge/-Biome-60A5FA?logo=biome&logoColor=white)                                                                                           |
| **Testing**       | ![Vitest](https://img.shields.io/badge/-Vitest-6E9F18?logo=vitest&logoColor=white)                                                                                        |
| **Language**      | ![TypeScript](https://img.shields.io/badge/-TypeScript_5.9-3178C6?logo=typescript&logoColor=white)                                                                        |

---

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) v1.0 or higher
- [Turso CLI](https://docs.turso.tech/cli/installation) for database

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/full-stack-hono.git
cd full-stack-hono

# Install dependencies
bun install

# Copy environment file
cp .env.example .env
```

### Database Setup

```bash
# Login to Turso
turso auth login

# Create database
turso db create my-app

# Get credentials
turso db show my-app --url           # Copy to TURSO_DATABASE_URL
turso db tokens create my-app        # Copy to TURSO_AUTH_TOKEN

# Push schema
bun run db:push
```

### Start Development

```bash
bun run dev
```

| Service        | URL                       |
| -------------- | ------------------------- |
| Frontend       | http://localhost:3000     |
| Backend API    | http://localhost:3001/api |
| Drizzle Studio | Run `bun run db:studio`   |

---

## Project Structure

```
full-stack-hono/
├── backend/                    # Backend source
│   ├── config/                 # Configuration & env validation
│   ├── controllers/            # Route handlers
│   ├── db/                     # Database schema & client
│   ├── lib/                    # Auth, errors, logger
│   ├── middleware/             # Custom middleware
│   ├── routes/                 # API routes
│   ├── services/               # Business logic
│   └── server.ts               # Server entry point
│
├── frontend/                   # Frontend source
│   ├── components/             # Reusable UI components
│   ├── features/               # Feature modules
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Auth client, RPC client
│   ├── pages/                  # Page components
│   ├── router.tsx              # TanStack Router config
│   └── main.tsx                # App entry point
│
├── shared/                     # Shared types
├── tests/                      # Test files
├── docs/                       # Documentation
└── ...config files
```

---

## Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Server
NODE_ENV=development
PORT=3001
APP_URL=                              # Required for production
BETTER_AUTH_URL=http://localhost:3001

# Database (Turso)
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=eyJ...

# Auth
BETTER_AUTH_SECRET=your-32-char-secret-key

# Email (Resend) - Required for production
RESEND_API_KEY=re_xxxxxxxxxx          # Optional in dev (logs to console)
EMAIL_FROM=noreply@example.com

# OAuth (Optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

> **Tip:** Generate a secure secret with: `openssl rand -base64 32`

---

## Authentication

Built-in authentication with [Better Auth](https://better-auth.com):

### Supported Methods

- Magic Link (via Resend)
- Google OAuth

### Frontend Usage

```typescript
import { authClient, signIn, signOut, useSession } from "./lib/auth-client";

// Sign in with Magic Link
await authClient.signIn.magicLink({ email, callbackURL: "/dashboard" });

// OAuth
await signIn.social({ provider: "google", callbackURL: "/dashboard" });

// Sign out
await signOut();

// Get session
const { data: session } = useSession();
```

### Protected Routes

```typescript
// Backend
app.get("/api/v1/protected", authMiddleware, (c) => {
  const user = c.get("user");
  return c.json({ user });
});

// Frontend (TanStack Router)
beforeLoad: async () => {
  const session = await getSession();
  if (!session.data) throw redirect({ to: "/login" });
};
```

---

## API Structure

### Versioned API

| Endpoint     | URL                     | Description            |
| ------------ | ----------------------- | ---------------------- |
| Health Check | `GET /api/health`       | Server health status   |
| Hello        | `GET /api/v1/hello`     | Hello world            |
| Users        | `GET /api/v1/users`     | List users (paginated) |
| User         | `GET /api/v1/users/:id` | Get user by ID         |
| Auth         | `/api/auth/*`           | Better Auth endpoints  |

### Pagination

List endpoints support pagination:

```
GET /api/v1/users?page=2&limit=10
```

Response includes metadata:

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

---

## Security

### Built-in Protections

| Feature               | Description                                         |
| --------------------- | --------------------------------------------------- |
| **Security Headers**  | X-Content-Type-Options, X-Frame-Options, HSTS, etc. |
| **Rate Limiting**     | 100 requests/minute per IP (with cleanup)           |
| **CORS**              | Configured for development & production             |
| **Input Validation**  | Zod validation on all inputs                        |
| **Error Handling**    | No sensitive data in production errors              |
| **Graceful Shutdown** | SIGTERM/SIGINT handling                             |
| **Request Tracing**   | X-Request-ID header in responses                    |

### Security Headers

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000 (production only)
```

---

## Testing

```bash
bun run test              # Run tests
bun run test:watch        # Watch mode
bun run test:coverage     # With coverage report
```

### Example Test

```typescript
import { describe, expect, it } from "vitest";

import app from "../../backend/index";

describe("API", () => {
  it("GET /api/hello returns success", async () => {
    const res = await app.request("/api/hello");
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
  });
});
```

---

## Scripts

| Script                | Description                            |
| --------------------- | -------------------------------------- |
| `bun run dev`         | Start development (frontend + backend) |
| `bun run build`       | Build for production                   |
| `bun run start`       | Start production server                |
| `bun run test`        | Run tests                              |
| `bun run lint`        | Lint code                              |
| `bun run lint:fix`    | Fix lint issues                        |
| `bun run format`      | Format code                            |
| `bun run typecheck`   | Type check                             |
| `bun run db:push`     | Push schema to database                |
| `bun run db:studio`   | Open Drizzle Studio                    |
| `bun run db:generate` | Generate migrations                    |
| `bun run db:migrate`  | Run migrations                         |

---

## Deployment

### Production Build

```bash
bun run build
bun run start
```

### Docker

```bash
# Build image
bun run docker:build

# Run container
docker run -p 3000:3000 --env-file .env full-stack-hono
```

### Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Set `APP_URL` to your domain
- [ ] Set `BETTER_AUTH_URL` to your domain
- [ ] Generate secure `BETTER_AUTH_SECRET`
- [ ] Configure Turso credentials
- [ ] Update OAuth redirect URIs

---

## Documentation

Detailed documentation is available in the [`docs/`](docs/) folder:

- [Full Documentation](docs/README.md) - Complete guide
- [API Reference](docs/README.md#api-development) - Creating endpoints
- [Authentication](docs/README.md#authentication) - Auth setup & usage
- [Database](docs/README.md#database) - Drizzle ORM usage
- [Security](docs/README.md#security) - Security features

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting a PR.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Notes

> **Rate Limiter:** Uses in-memory storage with automatic cleanup. For multi-instance deployments, consider using Redis.

> **Magic Link:** In development, magic links are logged to console. In production, emails are sent via Resend.

> **Local Development:** This boilerplate uses Turso cloud. Local SQLite is possible but requires code changes.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
