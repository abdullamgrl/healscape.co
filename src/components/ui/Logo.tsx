import Link from "next/link";
import { LogoMark } from "./icons";

export function Logo({
  href = "/",
  label = "HealScape home",
  light = false,
}: {
  href?: string;
  label?: string;
  /** For dark backgrounds. */
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      dir="ltr"
      className={`inline-flex items-center gap-2.5 text-[23px] font-bold tracking-[-0.03em] no-underline ${light ? "text-white" : "text-forest"}`}
    >
      <LogoMark size={32} />
      <span>
        Heal<span className={light ? "text-mint" : "text-emerald-text"}>Scape</span>
      </span>
    </Link>
  );
}
