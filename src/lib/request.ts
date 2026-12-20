import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";

/** Salted SHA-256 of the visitor's IP address, for rate limiting. The raw IP is never stored. */
export async function getIpHash() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip");
  if (!ip) return null;
  const salt = process.env.ENQUIRY_IP_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}
