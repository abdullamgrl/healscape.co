import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import type { TeamRole } from "@/generated/prisma/enums";

/*
 * Admin sign-in: a team member asks for a link, we email a one-time token (valid 15 minutes),
 * and opening it creates a session. The browser keeps a random session token in an httpOnly
 * cookie; the database stores only SHA-256 hashes of tokens, so a database leak can't be
 * used to sign in. Every admin page and action calls requireAdmin() itself.
 */

export const SESSION_COOKIE = "hs_admin";
export const SESSION_DAYS = 14;
export const LINK_MINUTES = 15;

export const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

/** Where sign-in links point. Never taken from the request's Host header, which a visitor controls. */
export const adminBaseUrl = () => (process.env.ADMIN_BASE_URL || "https://healscape.co").replace(/\/$/, "");

export type Admin = { id: string; name: string; email: string; role: TeamRole };

/** The signed-in team member, or null. Cached for the length of one request. */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  const session = await getDb().adminSession.findUnique({
    where: { tokenHash: sha256(token) },
    include: { member: true },
  });
  if (!session || session.expiresAt <= new Date() || !session.member.active) return null;
  const { id, name, email, role } = session.member;
  return { id, name, email, role };
});

export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** Only for team management. */
export async function requireTeamAdmin(): Promise<Admin> {
  const admin = await requireAdmin();
  if (admin.role !== "ADMIN") redirect("/admin");
  return admin;
}
