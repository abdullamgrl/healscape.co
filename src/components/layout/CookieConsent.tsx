"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import type { Messages } from "@/i18n/messages";
import { bannerVisible, choose, getChoice, openCookieSettings, subscribe, track } from "@/lib/tracking";

/**
 * Asks before Google Analytics and Meta are used, and reports page views and WhatsApp clicks
 * once the visitor accepts. Accept and Decline look equally easy to press on purpose.
 */
export function CookieConsent({ t }: { t: Messages["cookies"] }) {
  const pathname = usePathname();
  const visible = useSyncExternalStore(subscribe, bannerVisible, () => false);
  const choice = useSyncExternalStore(subscribe, getChoice, () => null);

  useEffect(() => {
    if (choice === "accepted") track("page");
  }, [choice, pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href^="https://wa.me/"]')) track("whatsapp");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!visible) return null;
  const button = "btn min-h-11 flex-1 justify-center";
  return (
    <section
      aria-label={t.label}
      className="fixed inset-x-3 bottom-[84px] z-40 rounded-2xl border border-[#e6d3a8] bg-[#fdf6e6] p-4 text-forest shadow-[0_16px_40px_rgba(11,51,45,0.22)] sm:inset-x-auto sm:bottom-5 sm:start-5 sm:w-[400px] sm:p-5"
    >
      <p className="text-[14.5px] leading-[1.55]">
        {t.text}{" "}
        <Link href="/privacy#cookies" className="inline-link">
          {t.more}
        </Link>
      </p>
      <div className="mt-3.5 flex gap-2.5">
        <button type="button" onClick={() => choose("accepted")} className={`${button} btn-primary`}>
          {t.accept}
        </button>
        <button type="button" onClick={() => choose("declined")} className={`${button} border border-forest bg-white text-forest hover:bg-strip`}>
          {t.decline}
        </button>
      </div>
    </section>
  );
}

/** Footer link that brings the banner back. */
export function CookieSettingsButton({ label, className }: { label: string; className: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={`cursor-pointer ${className}`}>
      {label}
    </button>
  );
}
