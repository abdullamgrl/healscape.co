import type { ReactNode } from "react";
import { getI18n } from "@/i18n/server";
import { WhatsAppButton } from "./buttons";

/** WhatsApp button with its labels in the page's language. Server Components only. */
export async function WhatsAppCta({
  message,
  children,
  outline,
  size,
  className,
}: {
  message?: string;
  children?: ReactNode;
  outline?: boolean;
  size?: "md" | "sm";
  className?: string;
}) {
  const { m } = await getI18n();
  return (
    <WhatsAppButton message={message} outline={outline} size={size} className={className} srText={m.common.opensWhatsApp}>
      {children ?? m.common.chatOnWhatsApp}
    </WhatsAppButton>
  );
}
