import { Suspense } from "react";
import { AdminHeader, HeaderBar } from "@/components/admin/AdminHeader";

export default function SignedInLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Suspense fallback={<HeaderBar />}>
        <AdminHeader />
      </Suspense>
      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </>
  );
}
