import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SceneDefs } from "@/components/scenery/Scenery";

/** Header, footer and WhatsApp button for the public website (not the admin section). */
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      <SceneDefs />
      <Header />
      <main id="main" className="flex-1 pb-6 pt-8 md:pt-12">
        {children}
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
