import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SceneDefs } from "@/components/scenery/Scenery";
import { JsonLd } from "@/components/ui/JsonLd";
import { VisitCounter } from "@/components/layout/VisitCounter";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { trackingOn } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { organizationData } from "@/lib/structured-data";

/** Header, footer and WhatsApp button for the public website (not the admin section). */
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const { m, locale } = await getI18n();
  return (
    <>
      <JsonLd data={organizationData(locale, m.meta.description)} />
      <SceneDefs />
      <Header />
      <main id="main" className="flex-1 pb-6 pt-8 md:pt-12">
        {children}
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <VisitCounter />
      {trackingOn && <CookieConsent t={m.cookies} />}
    </>
  );
}
