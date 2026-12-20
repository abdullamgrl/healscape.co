import { AdminBrand } from "./AdminBrand";

export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="mb-5 flex justify-center">
          <AdminBrand />
        </div>
        <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[0_8px_30px_rgba(11,51,45,0.06)]">
          {children}
        </div>
        <p className="mt-4 text-center text-[13px] text-ink-muted">For the HealScape care team only.</p>
      </div>
    </div>
  );
}
