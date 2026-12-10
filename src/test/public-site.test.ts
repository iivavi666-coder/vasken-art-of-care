import { isRedirect } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { Route as accountRoute } from "@/routes/auth";
import { Route as recoveryRoute } from "@/routes/reset-password";

describe("Public salon access", () => {
  it.each([
    ["account", accountRoute],
    ["password recovery", recoveryRoute],
  ] as const)("redirects former %s access to the public homepage", (_, route) => {
    let result: unknown;
    try {
      route.options.beforeLoad?.({} as never);
    } catch (error) {
      result = error;
    }
    expect(isRedirect(result)).toBe(true);
    if (!isRedirect(result)) throw new Error("Expected a public homepage redirect");
    expect(result.options.to).toBe("/");
    expect(result.status).toBe(301);
    expect(route.options.staticData?.sitemap).toBe(false);
  });
});