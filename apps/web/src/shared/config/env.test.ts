import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const VALID_API_URL = "http://localhost:8080/api";
const VALID_WS_URL = "ws://localhost:8080/ws";

describe("env", () => {
  beforeEach(() => {
    // env.ts validates on import, so every test needs a fresh copy of the module.
    vi.resetModules();
    vi.stubEnv("VITE_API_URL", VALID_API_URL);
    vi.stubEnv("VITE_WS_URL", VALID_WS_URL);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns parsed values when variables are valid", async () => {
    const { env } = await import("./env");

    expect(env).toEqual({ VITE_API_URL: VALID_API_URL, VITE_WS_URL: VALID_WS_URL });
  });

  it("throws when VITE_API_URL is not a URL", async () => {
    vi.stubEnv("VITE_API_URL", "not-a-url");

    await expect(import("./env")).rejects.toThrow(/VITE_API_URL/);
  });

  it("throws when VITE_WS_URL does not use a websocket protocol", async () => {
    vi.stubEnv("VITE_WS_URL", "http://localhost:8080/ws");

    await expect(import("./env")).rejects.toThrow(/VITE_WS_URL/);
  });
});
