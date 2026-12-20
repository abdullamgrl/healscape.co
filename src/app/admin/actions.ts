"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getIpHash } from "@/lib/request";
import { emailConfigured, sendSignInLink } from "@/lib/email";
import {
  LINK_MINUTES,
  SESSION_COOKIE,
  SESSION_DAYS,
  adminBaseUrl,
  getAdmin,
  newToken,
  requireAdmin,
  requireTeamAdmin,
  sha256,
} from "@/lib/admin/auth";
import { STATUS_LABEL } from "@/lib/admin/labels";
import { EnquiryStatus, TeamRole } from "@/generated/prisma/enums";

/*
 * Server actions for /admin. These are public endpoints (anyone can POST to them), so each one
 * checks the session itself and validates its input; hiding buttons in the UI is not security.
 */

const uuid = z.uuid();
const emailField = z.string().trim().toLowerCase().max(160).pipe(z.email());

/* ---------------------------------- Sign-in ---------------------------------- */

export type SignInState = { status: "idle" } | { status: "sent"; email: string } | { status: "error"; message: string };

export async function requestSignInLink(_prev: SignInState, form: FormData): Promise<SignInState> {
  const parsed = emailField.safeParse(form.get("email"));
  if (!parsed.success) return { status: "error", message: "Please enter a valid email address." };
  const email = parsed.data;
  if (!emailConfigured()) return { status: "error", message: "Email isn't set up on this server, so sign-in links can't be sent." };

  const db = getDb();
  const ipHash = await getIpHash();
  const since = new Date(Date.now() - 15 * 60_000);
  if (ipHash && (await db.loginToken.count({ where: { ipHash, createdAt: { gte: since } } })) >= 5) {
    return { status: "error", message: "Too many sign-in attempts. Please wait 15 minutes and try again." };
  }

  // The reply is the same whether or not the address is on the team, so the form can't be
  // used to find out who works at HealScape.
  const sent: SignInState = { status: "sent", email };
  const member = await db.teamMember.findUnique({ where: { email } });
  if (!member?.active) {
    await db.loginToken.create({
      data: { tokenHash: sha256(newToken()), email, expiresAt: new Date(), usedAt: new Date(), ipHash },
    });
    return sent;
  }
  if ((await db.loginToken.count({ where: { email, createdAt: { gte: since } } })) >= 3) return sent;

  const token = newToken();
  await db.loginToken.create({
    data: { tokenHash: sha256(token), email, expiresAt: new Date(Date.now() + LINK_MINUTES * 60_000), ipHash },
  });
  try {
    await sendSignInLink(member, `${adminBaseUrl()}/admin/login/verify?token=${token}`, LINK_MINUTES);
  } catch (err) {
    console.error("Sign-in email failed", err);
    return { status: "error", message: "We couldn't send the email just now. Please try again." };
  }
  return sent;
}

/**
 * Runs when the person clicks "Sign in" on the verify page (not when the link is opened,
 * because email security scanners open links automatically and would use them up).
 */
export async function completeSignIn(form: FormData) {
  const token = String(form.get("token") ?? "");
  if (!token || token.length > 100) redirect("/admin/login?error=link");
  const db = getDb();
  const tokenHash = sha256(token);
  const now = new Date();
  // Mark the link used in the same statement that checks it, so it can only work once.
  const claimed = await db.loginToken.updateMany({
    where: { tokenHash, usedAt: null, expiresAt: { gt: now } },
    data: { usedAt: now },
  });
  if (claimed.count !== 1) redirect("/admin/login?error=link");
  const login = await db.loginToken.findUnique({ where: { tokenHash } });
  const member = login && (await db.teamMember.findUnique({ where: { email: login.email } }));
  if (!member?.active) redirect("/admin/login?error=link");

  const sessionToken = newToken();
  await db.adminSession.create({
    data: {
      tokenHash: sha256(sessionToken),
      memberId: member.id,
      expiresAt: new Date(now.getTime() + SESSION_DAYS * 86_400_000),
    },
  });
  await db.teamMember.update({ where: { id: member.id }, data: { lastLoginAt: now } });
  // Tidy up: old links and expired sessions.
  await db.loginToken.deleteMany({ where: { createdAt: { lt: new Date(now.getTime() - 7 * 86_400_000) } } });
  await db.adminSession.deleteMany({ where: { expiresAt: { lt: now } } });

  (await cookies()).set(SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: adminBaseUrl().startsWith("https://"), // Always true on healscape.co.
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_DAYS * 86_400,
  });
  redirect("/admin");
}

export async function signOut() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await getDb().adminSession.deleteMany({ where: { tokenHash: sha256(token) } });
  store.delete({ name: SESSION_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

/* --------------------------------- Enquiries --------------------------------- */

export async function setEnquiryStatus(form: FormData) {
  const admin = await requireAdmin();
  const id = uuid.parse(form.get("id"));
  const status = z.enum(EnquiryStatus).parse(form.get("status"));
  const db = getDb();
  const current = await db.enquiry.findUnique({ where: { id }, select: { status: true } });
  if (!current || current.status === status) return;
  await db.$transaction([
    db.enquiry.update({ where: { id }, data: { status } }),
    db.enquiryActivity.create({
      data: {
        enquiryId: id,
        memberId: admin.id,
        kind: "STATUS",
        body: `${STATUS_LABEL[current.status]} → ${STATUS_LABEL[status]}`,
      },
    }),
  ]);
  refresh();
}

export async function assignEnquiry(form: FormData) {
  const admin = await requireAdmin();
  const id = uuid.parse(form.get("id"));
  const raw = String(form.get("memberId") ?? "");
  const memberId = raw ? uuid.parse(raw) : null;
  const db = getDb();
  const [enquiry, member] = await Promise.all([
    db.enquiry.findUnique({ where: { id }, select: { assignedToId: true } }),
    memberId ? db.teamMember.findFirst({ where: { id: memberId, active: true } }) : null,
  ]);
  if (!enquiry || enquiry.assignedToId === memberId || (memberId && !member)) return;
  await db.$transaction([
    db.enquiry.update({ where: { id }, data: { assignedToId: memberId } }),
    db.enquiryActivity.create({
      data: { enquiryId: id, memberId: admin.id, kind: "ASSIGN", body: member ? `Assigned to ${member.name}` : "Unassigned" },
    }),
  ]);
  refresh();
}

export async function addNote(form: FormData) {
  const admin = await requireAdmin();
  const id = uuid.parse(form.get("id"));
  const body = z.string().trim().min(1).max(4000).safeParse(form.get("body"));
  if (!body.success) return;
  const db = getDb();
  if (!(await db.enquiry.findUnique({ where: { id }, select: { id: true } }))) return;
  await db.enquiryActivity.create({ data: { enquiryId: id, memberId: admin.id, kind: "NOTE", body: body.data } });
  refresh();
}

/* ----------------------------------- Team ----------------------------------- */

export type TeamFormState = { status: "idle" } | { status: "ok"; message: string } | { status: "error"; message: string };

export async function addTeamMember(_prev: TeamFormState, form: FormData): Promise<TeamFormState> {
  await requireTeamAdmin();
  const parsed = z
    .object({
      email: emailField,
      name: z.string().trim().min(1, "Please add a name.").max(80),
      role: z.enum(TeamRole),
    })
    .safeParse({ email: form.get("email"), name: form.get("name"), role: form.get("role") });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check the form." };
  const { email, name, role } = parsed.data;
  await getDb().teamMember.upsert({
    where: { email },
    create: { email, name, role },
    update: { name, role, active: true },
  });
  refresh();
  return { status: "ok", message: `${name} can now sign in at healscape.co/admin with ${email}.` };
}

export async function setMemberActive(form: FormData) {
  const admin = await requireTeamAdmin();
  const id = uuid.parse(form.get("id"));
  const active = form.get("active") === "true";
  if (id === admin.id) return; // Nobody can lock themselves out.
  const db = getDb();
  await db.teamMember.update({ where: { id }, data: { active } });
  if (!active) await db.adminSession.deleteMany({ where: { memberId: id } });
  refresh();
}

export async function setMemberRole(form: FormData) {
  const admin = await requireTeamAdmin();
  const id = uuid.parse(form.get("id"));
  const role = z.enum(TeamRole).parse(form.get("role"));
  if (id === admin.id) return; // Keeps at least one admin: you can't demote yourself.
  await getDb().teamMember.update({ where: { id }, data: { role } });
  refresh();
}

/** Used by the sign-in page to skip the form when already signed in. */
export async function isSignedIn() {
  return Boolean(await getAdmin());
}
