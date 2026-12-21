"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Languages, Menu, X } from "lucide-react";
import type { NavItem } from "@/content/site";
import type { SpecialityId } from "@/content/specialities";
import type { Messages } from "@/i18n/messages";
import { switchLocalePath, type Locale } from "@/i18n/config";
import { Logo } from "@/components/ui/Logo";
import { SpecialityIcon } from "@/components/ui/icons";
import {
  ButtonLink,
  ForwardArrow,
  WhatsAppButton,
} from "@/components/ui/buttons";
import { rememberLanguageChoice } from "./LanguageSuggestion";

export type HeaderProps = {
  t: Messages["header"];
  common: Messages["common"];
  nav: NavItem[];
  specialities: {
    id: SpecialityId;
    kind: "medical" | "wellness";
    name: string;
    covers: string;
  }[];
  homeHref: string;
  specialitiesHref: string;
  enquiryHref: string;
  whatsappMessage: string;
  /** The other language, when a link to it should be shown. */
  otherLocale?: Locale;
};

/** Text comes in as props (this is a Client Component, for the menus), already in the page's language. */
export function SiteHeader({
  t,
  common,
  nav,
  specialities,
  homeHref,
  specialitiesHref,
  enquiryHref,
  whatsappMessage,
  otherLocale,
}: HeaderProps) {
  // English pages are pre-built at their internal /en address (see proxy.ts) but served without it.
  const pathname = usePathname().replace(/^\/en(?=\/|$)/, "") || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ddOpen) return;
    function onClick(e: MouseEvent) {
      if (ddRef.current && !ddRef.current.contains(e.target as Node))
        setDdOpen(false);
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

  // On the home page the header is see-through over the painted sky until the visitor scrolls.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const clear = pathname === homeHref && !scrolled && !menuOpen;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const navLink =
    "whitespace-nowrap border-b border-[#eef2f0] py-3 text-base font-medium text-ink-2 no-underline hover:text-forest lg:border-0 lg:py-0 lg:text-[14.5px] aria-[current=page]:font-semibold aria-[current=page]:text-forest";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        clear
          ? "border-transparent bg-transparent"
          : menuOpen
            ? "border-white/60 bg-white/90 backdrop-blur-xl backdrop-saturate-[1.8]"
            : // Frosted "liquid glass": the page shows through, softly blurred, with a light top edge.
              "border-white/50 bg-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-1px_0_rgba(13,59,52,0.06),0_8px_28px_rgba(13,59,52,0.10)] backdrop-blur-xl backdrop-saturate-[1.8]"
      }`}
    >
      <a
        href="#main"
        className="absolute -start-[9999px] top-2 z-[100] rounded-lg bg-forest px-3.5 py-2.5 text-white focus:start-2"
      >
        {common.skipToContent}
      </a>
      <div className="wrap flex min-h-[var(--header-h)] max-w-[1280px] items-center justify-between gap-5">
        <Logo href={homeHref} label={common.homeLink} />

        <nav
          id="primary-nav"
          aria-label={t.primaryNav}
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-white px-5 pb-3.5 pt-1.5 shadow-[0_12px_24px_rgba(11,51,45,0.08)] lg:static lg:flex lg:flex-row lg:items-center lg:gap-4 lg:border-0 xl:gap-6 lg:bg-transparent lg:p-0 lg:shadow-none`}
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
              className={`flex w-full items-center justify-between gap-1.5 whitespace-nowrap py-3 text-base font-medium hover:text-forest lg:w-auto lg:py-2 lg:text-[14.5px] ${
                isActive(specialitiesHref)
                  ? "font-semibold text-forest"
                  : "text-ink-2"
              }`}
            >
              {t.specialities}
              <ChevronDown
                size={14}
                strokeWidth={2.5}
                aria-hidden="true"
                className={`transition-transform lg:group-hover:rotate-180 ${ddOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id="spec-menu"
              className={`${ddOpen ? "block" : "hidden"} pb-2.5 lg:group-hover:block lg:absolute lg:-start-6 lg:top-[calc(100%+14px)] lg:w-[640px] lg:rounded-2xl lg:border lg:border-line lg:bg-white lg:p-3.5 lg:shadow-[0_24px_48px_rgba(11,51,45,0.14)] lg:before:absolute lg:before:inset-x-0 lg:before:-top-4 lg:before:h-4`}
            >
              <div className="grid gap-1 lg:grid-cols-2">
                {specialities.map((s) => (
                  <Link
                    key={s.id}
                    href={`${specialitiesHref}#${s.id}`}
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
                      <strong className="block text-[15px] font-semibold text-forest lg:text-[14.5px]">
                        {s.name}
                      </strong>
                      <small className="hidden text-[13px] text-ink-muted lg:block">
                        {s.covers}
                      </small>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line px-1.5 pt-3 text-[13px] text-ink-muted lg:px-2.5">
                <Link
                  href={specialitiesHref}
                  onClick={closeAll}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-forest no-underline hover:underline"
                >
                  {t.viewAllSpecialities} <ForwardArrow size={15} />
                </Link>
                <span className="hidden lg:inline">{t.coordinatedWith}</span>
              </div>
            </div>
          </div>

          {nav.map((item) => (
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

          {otherLocale && (
            <Link
              href={switchLocalePath(pathname, otherLocale)}
              hrefLang={otherLocale}
              lang={otherLocale}
              onClick={() => {
                rememberLanguageChoice();
                closeAll();
              }}
              className={`${navLink} inline-flex items-center gap-1.5 lg:hidden`}
            >
              <Languages size={17} aria-hidden="true" />
              {t.switchLanguage}
            </Link>
          )}

          <div className="mt-3 grid gap-2 sm:hidden">
            <ButtonLink href={enquiryHref} arrow>
              {common.startEnquiry}
            </ButtonLink>
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          {otherLocale && (
            <Link
              href={switchLocalePath(pathname, otherLocale)}
              hrefLang={otherLocale}
              lang={otherLocale}
              onClick={rememberLanguageChoice}
              title={t.switchLanguageLabel}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2 py-2 text-[14.5px] font-semibold text-forest no-underline hover:bg-strip lg:inline-flex"
            >
              <Languages size={17} aria-hidden="true" />
              {/* Icon only on smaller laptops, where the full row would not fit. */}
              <span className="sr-only xl:not-sr-only">{t.switchLanguage}</span>
            </Link>
          )}
          <WhatsAppButton
            message={whatsappMessage}
            size="sm"
            className="hidden whitespace-nowrap 2xl:inline-flex"
            srText={common.opensWhatsApp}
          >
            {common.whatsApp}
          </WhatsAppButton>
          <ButtonLink
            href={enquiryHref}
            size="sm"
            className="hidden whitespace-nowrap sm:inline-flex"
          >
            {common.startEnquiry}
          </ButtonLink>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-forest lg:hidden"
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
