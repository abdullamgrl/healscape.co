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

/** Internal or external link styled as a button. External links open in a new tab. */
export function ButtonLink({ href, children, variant = "primary", size = "md", arrow, className }: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={17} aria-hidden="true" />}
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
  children?: ReactNode;
  size?: "md" | "sm";
  /** Outline style without the icon, as used for secondary "Ask on WhatsApp" links. */
  outline?: boolean;
  className?: string;
};

export function WhatsAppButton({ message, children = "Chat on WhatsApp", size = "md", outline, className }: WhatsAppButtonProps) {
  return (
    <ButtonLink href={whatsappLink(message)} variant={outline ? "outline" : "whatsapp"} size={size} className={className}>
      {!outline && <WhatsAppIcon size={size === "sm" ? 16 : 18} />}
      {children}
      <span className="sr-only"> (opens WhatsApp)</span>
    </ButtonLink>
  );
}

/** Text link with a trailing arrow, used at the bottom of cards. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`text-link inline-flex items-center gap-1.5 text-[15px] ${className ?? ""}`}>
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
