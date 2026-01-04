import { magicLinkClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

const getBaseUrl = () => {
  if (typeof window === "undefined") return "";
  return window.location.hostname === "localhost" ? "http://localhost:3001" : "";
};

export const authClient = createAuthClient({
  baseURL: getBaseUrl(),
  plugins: [magicLinkClient()],
});

export const { signIn, signOut, useSession, getSession } = authClient;
