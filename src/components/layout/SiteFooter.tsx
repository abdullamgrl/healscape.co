import Link from "next/link";
import { footerNav, legalNav, site } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { Logo } from "@/components/ui/Logo";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await copyrightYear();
  return (
    <footer className="mt-12 border-t border-line bg-sand">
      <div className="wrap">
        <div className="grid gap-8 py-8 md:grid-cols-[1.2fr_2fr]">
          <div className="grid content-start gap-3 text-[14.5px] text-forest">
            <Logo />
            <p className="max-w-[340px] text-ink-2">
              Medical navigation and coordination for international patients seeking care in {site.base}.
            </p>
            <p>
              Based in: <strong className="font-semibold">{site.location}</strong>
            </p>
            <p>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="font-semibold no-underline hover:underline">
                {site.email}
              </a>
            </p>
            <p>
              WhatsApp:{" "}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold no-underline hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </p>
            {/* TODO: add the registered company name and office address once confirmed. */}
          </div>
          <nav aria-label="Footer" className="grid content-start gap-x-6 gap-y-2.5 text-[14.5px] sm:grid-cols-2 md:grid-cols-3">
            {[...footerNav, ...legalNav].map((item) => (
              <Link key={item.href} href={item.href} className="font-medium text-forest no-underline hover:underline">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-[#e2dbcf] pb-6 pt-4 text-center text-[13.5px] text-ink-2">
          <p>
            <strong className="text-forest">Not for emergencies.</strong> If you need urgent medical help, contact your
            local emergency services.
          </p>
          <p className="mt-1.5">
            HealScape provides medical navigation and coordination services, not medical diagnosis or treatment. All
            clinical decisions are made by qualified healthcare professionals. Treatment availability and outcomes depend
            on individual medical assessment and the treating provider.
          </p>
          <p className="mt-1.5">&copy; {year} HealScape. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
