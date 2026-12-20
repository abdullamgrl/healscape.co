import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/links";
import { WhatsAppIcon } from "./icons";

type Variant = "primary" | "light" | "outline" | "whatsapp";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
};

function classes(variant: Variant, size: "md" | "sm", className?: string) {
  return ["btn", `btn-${variant}`, size === "sm" ? "btn-sm" : "", className ?? ""].filter(Boolean).join(" ");
}

/** Arrow that points the reading direction (flipped on Arabic pages). */
export function ForwardArrow({ size = 17 }: { size?: number }) {
  return <ArrowRight size={size} aria-hidden="true" className="rtl:-scale-x-100" />;
}

/**
 * Internal or external link styled as a button. External links open in a new tab.
 * Internal hrefs must already be in the page's language (use `l()` from getI18n).
 */
export function ButtonLink({ href, children, variant = "primary", size = "md", arrow, className }: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {arrow && <ForwardArrow />}
    </>
  );
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes(variant, size, className)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes(variant, size, className)}>
      {content}
    </Link>
  );
}

type WhatsAppButtonProps = {
  message?: string;
  children: ReactNode;
  /** Screen-reader text after the label, e.g. " (opens WhatsApp)". */
  srText: string;
  size?: "md" | "sm";
  /** Outline style without the icon, as used for secondary "Ask on WhatsApp" links. */
  outline?: boolean;
  className?: string;
};

export function WhatsAppButton({ message, children, srText, size = "md", outline, className }: WhatsAppButtonProps) {
  return (
    <ButtonLink href={whatsappLink(message)} variant={outline ? "outline" : "whatsapp"} size={size} className={className}>
      {!outline && <WhatsAppIcon size={size === "sm" ? 16 : 18} />}
      {children}
      <span className="sr-only">{srText}</span>
    </ButtonLink>
  );
}

/** Text link with a trailing arrow, used at the bottom of cards. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`text-link inline-flex items-center gap-1.5 text-[15px] ${className ?? ""}`}>
      {children}
      <ForwardArrow size={16} />
    </Link>
  );
}
