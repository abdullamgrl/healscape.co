import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/auth";
import { AuthCard } from "@/components/admin/AuthCard";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthCard>
      <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
        <RedirectIfSignedIn />
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}

async function RedirectIfSignedIn() {
  if (await getAdmin()) redirect("/admin");
  return null;
}
