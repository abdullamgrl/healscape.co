import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getDb } from "@/lib/db";
import { sha256 } from "@/lib/admin/auth";
import { completeSignIn } from "@/app/admin/actions";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { AuthCard } from "@/components/admin/AuthCard";

export const metadata: Metadata = { title: "Sign in", referrer: "no-referrer" };

/*
 * Opening the emailed link only shows this page; the sign-in happens when the button is
 * pressed. Email security scanners open links automatically and would otherwise use them up.
 */
export default function VerifyPage({ searchParams }: PageProps<"/admin/login/verify">) {
  return (
    <AuthCard>
      <Suspense fallback={<p className="text-ink-muted">Checking your link…</p>}>
        <Verify searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function Verify({ searchParams }: { searchParams: PageProps<"/admin/login/verify">["searchParams"] }) {
  const raw = (await searchParams).token;
  const token = typeof raw === "string" && raw.length <= 100 ? raw : "";
  const login = token ? await getDb().loginToken.findUnique({ where: { tokenHash: sha256(token) } }) : null;
  const valid = login && !login.usedAt && login.expiresAt > new Date();

  if (!valid) {
    return (
      <div className="grid gap-3">
        <h1 className="text-[22px] font-bold text-forest">This link has expired</h1>
        <p className="text-[15px] text-ink-2">Sign-in links work once and expire after 15 minutes.</p>
        <Link href="/admin/login" className="btn btn-primary w-full">
          Get a new link
        </Link>
      </div>
    );
  }
  return (
    <form action={completeSignIn} className="grid gap-4">
      <input type="hidden" name="token" value={token} />
      <div>
        <h1 className="text-[22px] font-bold text-forest">Sign in to HealScape admin</h1>
        <p className="mt-1 text-[15px] text-ink-2">
          Signing in as <strong className="text-ink">{login.email}</strong>. You&apos;ll stay signed in on this device for 14
          days.
        </p>
      </div>
      <SubmitButton pendingLabel="Signing in…" className="btn btn-primary w-full">
        Sign in
      </SubmitButton>
    </form>
  );
}
