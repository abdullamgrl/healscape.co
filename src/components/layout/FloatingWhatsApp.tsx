import { getI18n } from "@/i18n/server";
import { whatsappLink } from "@/lib/links";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Round WhatsApp button fixed to the corner on screens where the header WhatsApp button is hidden (below 1536px wide). */
export async function FloatingWhatsApp() {
  const { m } = await getI18n();
  return (
    <a
      href={whatsappLink(m.whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={m.floatingWhatsApp}
      className="fixed bottom-4 end-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_rgba(11,51,45,0.25)] transition-transform hover:-translate-y-0.5 hover:bg-whatsapp-dark 2xl:hidden"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
