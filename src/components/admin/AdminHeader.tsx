import Link from "next/link";
import { LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { signOut } from "@/app/admin/actions";
import { AdminBrand } from "./AdminBrand";

/** Top bar of the signed-in admin area. Reading the session here also sends signed-out visitors to the sign-in page. */
export async function AdminHeader() {
  const admin = await requireAdmin();
  return (
    <HeaderBar>
      <nav aria-label="Admin" className="flex items-center gap-1 text-[14.5px] font-semibold">
        <Link href="/admin" className="rounded-[8px] px-3 py-2 text-white no-underline hover:bg-white/10">
          Enquiries
        </Link>
        {admin.role === "ADMIN" && (
          <Link href="/admin/team" className="rounded-[8px] px-3 py-2 text-white no-underline hover:bg-white/10">
            Team
          </Link>
        )}
      </nav>
      <div className="ml-auto flex items-center gap-3 text-[14px]">
        <span className="hidden text-mist sm:inline" title={admin.email}>
          {admin.name}
        </span>
        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[8px] px-3 py-2 font-semibold text-white hover:bg-white/10"
          >
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </form>
      </div>
    </HeaderBar>
  );
}

export function HeaderBar({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-20 bg-forest">
      <div className="mx-auto flex min-h-[60px] max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 sm:px-6">
        <Link href="/admin" className="no-underline" aria-label="HealScape admin home">
          <AdminBrand light />
        </Link>
        {children}
      </div>
    </header>
  );
}
