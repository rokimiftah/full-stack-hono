import { useRouter } from "@tanstack/react-router";

import { signOut, useSession } from "../lib/auth-client";

export function Dashboard() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.navigate({ to: "/" });
  };

  if (isPending) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm transition-colors hover:bg-gray-200"
          >
            Logout
          </button>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-semibold">Welcome back!</h2>
          {session?.user && (
            <div className="space-y-2 text-gray-600">
              <p>
                <span className="font-medium">Email:</span> {session.user.email}
              </p>
              {session.user.name && (
                <p>
                  <span className="font-medium">Name:</span> {session.user.name}
                </p>
              )}
              {session.user.image && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">Avatar:</span>
                  <img src={session.user.image} alt="Avatar" className="h-10 w-10 rounded-full" />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
