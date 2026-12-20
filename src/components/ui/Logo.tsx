import Link from "next/link";
import { LogoMark } from "./icons";

export function Logo({ href = "/", label = "HealScape home" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      dir="ltr"
      className="inline-flex items-center gap-2.5 text-[23px] font-bold tracking-[-0.03em] text-forest no-underline"
    >
      <LogoMark size={32} />
      <span>
        Heal<span className="text-emerald-text">Scape</span>
      </span>
    </Link>
  );
}
