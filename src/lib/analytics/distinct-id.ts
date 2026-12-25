import crypto from "node:crypto";

const runtimeEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env || {};
const readEnv = (key: string): string =>
  (typeof process !== "undefined" ? process.env[key] : "") || runtimeEnv[key] || "";

const distinctIdSecret = (): string =>
  readEnv("NEWSLETTER_FLOW_SECRET") || readEnv("PUBLIC_POSTHOG_KEY") || "lc-growth-distinct-id";

export const buildAnalyticsDistinctId = (seed: string): string => {
  const normalized = seed.trim().toLowerCase();
  if (!normalized) return "";

  const digest = crypto
    .createHmac("sha256", distinctIdSecret())
    .update(normalized)
    .digest("hex");

  return `growth_user:${digest.slice(0, 32)}`;
};
