import { createNeonAuth } from "@neon/auth/next/server";

const FALLBACK_DEV_SECRET =
  "physica-local-dev-cookie-secret-change-in-production-32chars";

const cookieSecret =
  process.env.NEON_AUTH_COOKIE_SECRET &&
  process.env.NEON_AUTH_COOKIE_SECRET.length >= 32
    ? process.env.NEON_AUTH_COOKIE_SECRET
    : FALLBACK_DEV_SECRET;

export const isNeonAuthConfigured = Boolean(
  process.env.NEON_AUTH_BASE_URL?.trim()
);

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL?.trim() || "https://placeholder.neonauth.local/neondb/auth",
  cookies: {
    secret: cookieSecret,
    sessionDataTtl: 300,
  },
});
