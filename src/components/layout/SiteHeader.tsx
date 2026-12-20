"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNav, whatsappMessages } from "@/content/site";
import { specialities } from "@/content/specialities";
import { Logo } from "@/components/ui/Logo";
import { SpecialityIcon } from "@/components/ui/icons";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ddOpen) return;
    function onClick(e: MouseEvent) {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDdOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDdOpen(false);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [ddOpen]);

  function closeAll() {
    setMenuOpen(false);
    setDdOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const navLink =
    "border-b border-[#eef2f0] py-3 text-base font-medium text-ink-2 no-underline hover:text-forest lg:border-0 lg:py-0 lg:text-[14.5px] aria-[current=page]:font-semibold aria-[current=page]:text-forest";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-[6px] backdrop-saturate-[1.4]">
      <a
        href="#main"
        className="absolute -left-[9999px] top-2 z-[100] rounded-lg bg-forest px-3.5 py-2.5 text-white focus:left-2"
      >
        Skip to content
      </a>
      <div className="wrap flex min-h-[var(--header-h)] items-center justify-between gap-5">
        <Logo />

        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-white px-5 pb-3.5 pt-1.5 shadow-[0_12px_24px_rgba(11,51,45,0.08)] lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {/* Specialities dropdown */}
          <div
            ref={ddRef}
            className="group relative border-b border-[#eef2f0] lg:border-0"
          >
            {/* Click or keyboard toggles the menu; on desktop it also opens on hover (CSS). */}
            <button
              type="button"
              aria-expanded={ddOpen}
              aria-controls="spec-menu"
              onClick={() => setDdOpen((o) => !o)}
              className={`flex w-full items-center justify-between gap-1.5 py-3 text-base font-medium hover:text-forest lg:w-auto lg:py-2 lg:text-[14.5px] ${
                isActive("/specialities") ? "font-semibold text-forest" : "text-ink-2"
              }`}
            >
              Specialities
              <ChevronDown size={14} strokeWidth={2.5} aria-hidden="true" className={`transition-transform lg:group-hover:rotate-180 ${ddOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id="spec-menu"
              className={`${ddOpen ? "block" : "hidden"} pb-2.5 lg:group-hover:block lg:absolute lg:-left-6 lg:top-[calc(100%+14px)] lg:w-[640px] lg:rounded-2xl lg:border lg:border-line lg:bg-white lg:p-3.5 lg:shadow-[0_24px_48px_rgba(11,51,45,0.14)] lg:before:absolute lg:before:inset-x-0 lg:before:-top-4 lg:before:h-4`}
            >
              <div className="grid gap-1 lg:grid-cols-2">
                {specialities.map((s) => (
                  <Link
                    key={s.id}
                    href={`/specialities#${s.id}`}
                    onClick={closeAll}
                    className={`flex items-center gap-3 rounded-[10px] px-1.5 py-2 no-underline hover:bg-strip lg:p-2.5 ${
                      s.kind === "wellness" ? "lg:col-span-2" : ""
                    }`}
                  >
                    <span
                      className={`icon-tile h-8 w-8 lg:h-[38px] lg:w-[38px] ${s.kind === "wellness" ? "bg-ayur text-ayur-ink" : ""}`}
                    >
                      <SpecialityIcon id={s.id} />
                    </span>
                    <span>
                      <strong className="block text-[15px] font-semibold text-forest lg:text-[14.5px]">{s.name}</strong>
                      <small className="hidden text-[13px] text-ink-muted lg:block">{s.covers}</small>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line px-1.5 pt-3 text-[13px] text-ink-muted lg:px-2.5">
                <Link
                  href="/specialities"
                  onClick={closeAll}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-forest no-underline hover:underline"
                >
                  View all specialities <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <span className="hidden lg:inline">Coordinated with accredited hospitals in Kerala</span>
              </div>
            </div>
          </div>

          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeAll}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`${navLink} last:border-0`}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-3 grid gap-2 sm:hidden">
            <ButtonLink href="/enquiry" arrow>
              Start Your Enquiry
            </ButtonLink>
          </div>
        </nav>

        <div className="flex items-center gap-2.5">
          <WhatsAppButton message={whatsappMessages.general} size="sm" className="hidden xl:inline-flex">
            WhatsApp
          </WhatsAppButton>
          <ButtonLink href="/enquiry" size="sm" className="hidden sm:inline-flex">
            Start Your Enquiry
          </ButtonLink>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-forest lg:hidden"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
