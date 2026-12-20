import { LogoMark } from "@/components/ui/icons";

export function AdminBrand({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[19px] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-forest"}`}>
      <LogoMark size={26} />
      <span>
        Heal<span className={light ? "text-mint" : "text-emerald-text"}>Scape</span>
        <span className={`ml-1.5 text-[14px] font-medium ${light ? "text-mist" : "text-ink-muted"}`}>Admin</span>
      </span>
    </span>
  );
}
