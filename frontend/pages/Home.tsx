import { Link } from "@tanstack/react-router";

import { useSession } from "../lib/auth-client";

const techStack = [
  { name: "Bun", color: "bg-black text-white" },
  { name: "Hono", color: "bg-orange-500 text-white" },
  { name: "React 19", color: "bg-sky-500 text-white" },
  { name: "Turso", color: "bg-emerald-500 text-white" },
  { name: "Drizzle", color: "bg-lime-500 text-black" },
  { name: "Better Auth", color: "bg-gray-800 text-white" },
  { name: "Tailwind v4", color: "bg-cyan-500 text-white" },
  { name: "Zod v4", color: "bg-blue-600 text-white" },
  { name: "TanStack", color: "bg-red-500 text-white" },
  { name: "Vitest", color: "bg-green-600 text-white" },
];

const features = [
  { icon: "🔐", title: "Magic Link Auth", desc: "Passwordless authentication with Resend" },
  { icon: "🌐", title: "Google OAuth", desc: "Social login integration" },
  { icon: "📦", title: "API Versioning", desc: "Future-proof API structure" },
  { icon: "📄", title: "Pagination", desc: "Built-in pagination helper" },
  { icon: "🛡️", title: "Security", desc: "Rate limiting, HSTS, security headers" },
  { icon: "🔍", title: "Health Check", desc: "Monitoring endpoint with DB latency" },
];

export function Home() {
  const { data: session } = useSession();

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-3xl space-y-12 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">Full-Stack Hono Boilerplate</h1>
          <p className="text-lg text-gray-600">
            A production-ready, type-safe, full-stack boilerplate for building modern web applications.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {techStack.map((tech) => (
            <span key={tech.name} className={`rounded-full px-3 py-1 text-sm font-medium ${tech.color}`}>
              {tech.name}
            </span>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl bg-white p-4 text-left shadow-sm">
              <div className="text-2xl">{feature.icon}</div>
              <h3 className="mt-2 font-semibold text-gray-900">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {session ? (
            <div className="space-y-2">
              <p className="text-gray-600">
                Welcome back, <span className="font-medium text-gray-900">{session.user.name || session.user.email}</span>
              </p>
              <Link
                to="/dashboard"
                className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700"
              >
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <Link
                to="/login"
                className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700"
              >
                Get Started
              </Link>
              <p className="text-sm text-gray-500">Sign in with Magic Link or Google OAuth</p>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-500">Built with Bun + Hono + React + Turso. Open source and ready for production.</p>
        </div>
      </div>
    </div>
  );
}
