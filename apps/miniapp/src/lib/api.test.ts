import { afterEach, expect, it, vi } from "vitest";
import { getApiBaseUrl, liteApi } from "./api";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("ignores URL and session overrides when sending Telegram credentials", async () => {
  vi.stubEnv("VITE_API_URL", "https://gateway.example/");
  vi.stubGlobal("window", {
    location: { search: "?api=https://other.example" },
    sessionStorage: { getItem: () => "https://other.example", setItem: vi.fn() },
    Telegram: { WebApp: { initData: "sample" } },
  });
  const request = vi.fn().mockResolvedValue(Response.json({}));
  vi.stubGlobal("fetch", request);
  await liteApi.getState();
  expect(request).toHaveBeenCalledWith("https://gateway.example/api/state",
    expect.objectContaining({ redirect: "error" }));
  expect(request.mock.calls[0]?.[1].headers.get("x-telegram-init-data")).toBe("sample");
});

it("supports same-origin API and rejects insecure remote servers", () => {
  vi.stubEnv("VITE_API_URL", "");
  expect(getApiBaseUrl()).toBe("");
  vi.stubEnv("VITE_API_URL", "http://gateway.example");
  expect(getApiBaseUrl).toThrow();
});
