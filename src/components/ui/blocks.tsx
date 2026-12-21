import Link from "next/link";
import type { ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { breadcrumbData } from "@/lib/structured-data";
import { JsonLd } from "./JsonLd";

/** Bulleted list with check marks, as in the concept's consultation and enquiry sections. */
export function CheckList({
  items,
  className,
  iconClassName = "text-emerald-text",
}: {
  items: ReactNode[];
  className?: string;
  iconClassName?: string;
}) {
  return (
    <ul className={`grid gap-2.5 ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <Check size={16} strokeWidth={3} className={`mt-1 shrink-0 ${iconClassName}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export type Crumb = { label: string; href?: string };

/** Breadcrumb that starts at the home page. `items` are the crumbs after "Home". */
export async function Breadcrumb({ items }: { items: Crumb[] }) {
  const { m, l } = await getI18n();
  const all: Crumb[] = [{ label: m.common.home, href: l("/") }, ...items];
  return (
    <nav aria-label={m.common.breadcrumb} className="mb-5 text-sm text-ink-muted">
      <JsonLd data={breadcrumbData(all)} />
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />}
            {item.href ? (
              <Link href={item.href} className="text-emerald-text no-underline hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Top of an inner page: breadcrumb, badge, heading and intro. */
export function PageHero({
  badge,
  title,
  children,
  crumb,
  actions,
}: {
  badge: string;
  title: ReactNode;
  children?: ReactNode;
  crumb: string;
  actions?: ReactNode;
}) {
  return (
    <>
      <Breadcrumb items={[{ label: crumb }]} />
      <section className="max-w-[760px]">
        <div className="badge">{badge}</div>
        <h1 className="h1 h1-page mb-[18px]">{title}</h1>
        {children && <div className="lede mb-6 max-w-[620px]">{children}</div>}
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </section>
    </>
  );
}

/** Dark forest band with a heading and buttons, used at the end of pages. */
export function CtaBand({ title, children, actions }: { title: string; children: ReactNode; actions: ReactNode }) {
  return (
    <section
      aria-label={title}
      className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[var(--radius-panel)] bg-forest px-5 py-7 text-[#e7f3ee] md:p-9"
    >
      <div>
        <h2 className="mb-1.5 text-[26px] font-bold tracking-[-0.02em] text-white md:text-[28px]">{title}</h2>
        <p className="max-w-[560px] text-[15.5px] text-mist">{children}</p>
      </div>
      <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto [&_.btn]:flex-1 sm:[&_.btn]:flex-none">
        {actions}
      </div>
    </section>
  );
}

/** Highlighted note strip. */
export function Note({
  icon,
  children,
  tone = "mint",
  className,
}: {
  icon: ReactNode;
  children: ReactNode;
  tone?: "mint" | "amber";
  className?: string;
}) {
  const toneClass =
    tone === "amber"
      ? "border-[#f1dfb3] bg-[#fff8e8] text-[#5a4413] [&>svg]:text-amber-text"
      : "border-[#d2e4db] bg-strip text-forest [&>svg]:text-emerald-text";
  return (
    <div role="note" className={`flex items-start gap-3 rounded-xl border px-[18px] py-3.5 text-[15px] ${toneClass} ${className ?? ""}`}>
      {icon}
      <div>{children}</div>
    </div>
  );
}
