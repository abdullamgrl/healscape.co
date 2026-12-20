"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { MailCheck } from "lucide-react";
import { requestSignInLink, type SignInState } from "@/app/admin/actions";
import { SubmitButton } from "./SubmitButton";

export function LoginForm() {
  const [state, action] = useActionState<SignInState, FormData>(requestSignInLink, { status: "idle" });
  const linkError = useSearchParams().get("error") === "link";

  if (state.status === "sent") {
    return (
      <div role="status" className="grid gap-3">
        <span className="icon-tile">
          <MailCheck size={22} aria-hidden="true" />
        </span>
        <h1 className="text-[22px] font-bold text-forest">Check your email</h1>
        <p className="text-[15px] text-ink-2">
          If <strong className="text-ink">{state.email}</strong> is on the HealScape team, we&apos;ve sent it a sign-in link.
          It works once and expires in 15 minutes.
        </p>
        <p className="text-[14px] text-ink-muted">Can&apos;t see it? Check spam, or wait a minute and try again.</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      <div>
        <h1 className="text-[22px] font-bold text-forest">Sign in</h1>
        <p className="mt-1 text-[15px] text-ink-2">Enter your team email and we&apos;ll send you a sign-in link.</p>
      </div>
      {linkError && (
        <p role="alert" className="rounded-[10px] bg-[#f6e3df] px-3 py-2 text-sm text-[#a2321f]">
          That sign-in link has expired or was already used. Please ask for a new one.
        </p>
      )}
      <div className="field">
        <label htmlFor="admin-email">Email address</label>
        <input id="admin-email" name="email" type="email" autoComplete="email" inputMode="email" required autoFocus />
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-[#a2321f]">
          {state.message}
        </p>
      )}
      <SubmitButton pendingLabel="Sending link…" className="btn btn-primary w-full">
        Email me a sign-in link
      </SubmitButton>
    </form>
  );
}
