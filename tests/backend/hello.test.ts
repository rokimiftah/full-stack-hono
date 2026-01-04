import { describe, expect, it } from "vitest";

describe("Hello API", () => {
  it("should return hello message", async () => {
    const response = await fetch("http://localhost:3001/api/hello");
    const data = await response.json();

    expect(response.ok).toBe(true);
    expect(data).toHaveProperty("message");
    expect(data.message).toBe("Hono Hello!");
  });
});
