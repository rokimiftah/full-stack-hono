import { Home } from "@/pages/Home";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
}));

vi.mock("@/stores/auth.store", () => ({
  useAuthStore: () => false,
}));

describe("Home Page", () => {
  it("should render sign in and sign up links when not authenticated", () => {
    render(<Home />);

    expect(screen.getByText("Sign in")).toBeDefined();
    expect(screen.getByText("Sign up")).toBeDefined();
  });
});
