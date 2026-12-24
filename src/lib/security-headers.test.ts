import assert from "node:assert/strict";
import test from "node:test";
import nextConfig, { securityHeaders } from "../../next.config.ts";

function header(name: string): string | undefined {
  return securityHeaders.find((h) => h.key === name)?.value;
}

test("security-header preset covers the audit headers without a CSP", () => {
  assert.equal(header("Strict-Transport-Security"), "max-age=63072000; includeSubDomains; preload");
  assert.equal(header("X-Content-Type-Options"), "nosniff");
  assert.equal(header("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(header("X-Frame-Options"), "DENY");
  assert.equal(header("Cross-Origin-Opener-Policy"), "same-origin");
  const permissions = header("Permissions-Policy") ?? "";
  assert.match(permissions, /camera=\(\)/);
  assert.match(permissions, /microphone=\(\)/);
  assert.match(permissions, /geolocation=\(\)/);
  assert.equal(
    securityHeaders.some((h) => h.key === "Content-Security-Policy"),
    false,
  );
});

test("Next.js hides X-Powered-By and applies the preset to every path", async () => {
  assert.equal(nextConfig.poweredByHeader, false);
  const routes = await nextConfig.headers?.();
  assert.ok(routes);
  assert.equal(routes.length, 1);
  assert.equal(routes[0]?.source, "/:path*");
  assert.equal(routes[0]?.headers, securityHeaders);
});
