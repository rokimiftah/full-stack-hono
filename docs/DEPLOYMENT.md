# Deployment Guide

Full-stack application with React frontend and Hono backend.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Backend**: Hono, Bun
- **Deployment**: Bun Server / Cloudflare Pages

## Project Structure

```
full-stack-hono/
├── frontend/              # React frontend
├── backend/
│   ├── routes/
│   │   ├── api.ts         # Shared API routes (used by Bun & Cloudflare)
│   │   └── index.ts       # Bun server entry
│   ├── controllers/
│   ├── services/
│   └── server.ts
├── functions/
│   └── api/
│       └── [[route]].ts   # Cloudflare Pages Functions handler
├── shared/                # Shared types/utilities
├── dist/
│   ├── frontend/          # Built frontend assets
│   └── backend/           # Built backend (optional)
├── wrangler.toml          # Cloudflare config
└── package.json
```

## Scripts

| Command                  | Description                           |
| ------------------------ | ------------------------------------- |
| `bun run dev:frontend`   | Start frontend dev server (port 3000) |
| `bun run dev:backend`    | Start backend dev server (port 3001)  |
| `bun run build`          | Build frontend + backend              |
| `bun run build:frontend` | Build frontend only                   |
| `bun run start`          | Run production server (port 3000)     |
| `bun run dev:cf`         | Run Cloudflare Pages dev server       |
| `bun run deploy:cf`      | Deploy to Cloudflare Pages            |

## Development

Run frontend and backend simultaneously:

```bash
# Terminal 1 - Frontend
bun run dev:frontend

# Terminal 2 - Backend
bun run dev:backend
```

Frontend at `http://localhost:3000`, backend at `http://localhost:3001`.
Vite proxy automatically forwards `/api/*` to backend.

## Deployment Options

### Option 1: Bun Server (VPS/Docker)

Deploy as a single unit - backend serves frontend assets.

```bash
# Build
bun run build

# Start production server
bun run start
```

Server runs at `http://localhost:3000`:

- `/api/*` → Backend API
- `/*` → Frontend static files

#### Docker

```bash
# Build image
docker build -t full-stack-hono .

# Run container
docker run -p 3000:3000 full-stack-hono
```

### Option 2: Cloudflare Pages + Functions

Frontend served by Cloudflare CDN, backend as Pages Functions.

#### Setup (one-time)

```bash
# Login to Cloudflare
bunx wrangler login
```

#### Deploy

```bash
bun run deploy:cf
```

#### Local Development

```bash
# Build frontend first
bun run build:frontend

# Run with Cloudflare runtime
bun run dev:cf
```

## API Routes

API routes are defined in `backend/routes/api.ts` and automatically available in:

- Bun server (via `backend/routes/index.ts`)
- Cloudflare Pages Functions (via `functions/api/[[route]].ts`)

### Adding New Routes

1. Create controller in `backend/controllers/`
2. Create route file in `backend/routes/`
3. Register in `backend/routes/api.ts`

```typescript
// backend/routes/api.ts
import { Hono } from "hono";

import helloRouter from "./hello.routes.ts";
import newRouter from "./new.routes.ts"; // add this
import usersRouter from "./users.routes.ts";

const api = new Hono();

api.route("/", helloRouter);
api.route("/", usersRouter);
api.route("/", newRouter); // add this

export default api;
```

Routes are automatically available in Bun server and Cloudflare.

## Environment Variables

| Variable   | Default                     | Description      |
| ---------- | --------------------------- | ---------------- |
| `PORT`     | `3001` (dev), `3000` (prod) | Server port      |
| `NODE_ENV` | `development`               | Environment mode |

## API Endpoints

| Method | Endpoint            | Description    |
| ------ | ------------------- | -------------- |
| GET    | `/api/health`       | Health check   |
| GET    | `/api/v1/hello`     | Hello world    |
| GET    | `/api/v1/users`     | Get all users  |
| GET    | `/api/v1/users/:id` | Get user by ID |

## Notes

- Cloudflare Pages Functions do not support Bun-specific APIs (use Web APIs)
- For Bun-only features, separate the logic and create a separate adapter
- Frontend build output in `dist/frontend/`, backend in `dist/backend/`
