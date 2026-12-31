// Only the server can issue a preview session after the Studio secret check.
import { createHmac, timingSafeEqual } from "node:crypto";

export const previewSeconds = 3600;
const sign = (expires: string, secret: string) =>
  createHmac("sha256", secret).update("sanity-preview." + expires).digest("hex");

export function issuePreviewSession(secret: string) {
  const expires = String(Math.floor(Date.now() / 1000) + previewSeconds);
  return expires + "." + sign(expires, secret);
}

export function validPreviewSession(cookie?: string, secret?: string) {
  if (!cookie || !secret) return false;
  const match = /^(\d+)\.([0-9a-f]{64})$/.exec(cookie);
  if (!match || Number(match[1]) <= Date.now() / 1000) return false;
  return timingSafeEqual(Buffer.from(match[2], "hex"), Buffer.from(sign(match[1], secret), "hex"));
}
