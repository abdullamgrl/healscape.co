import { ButtonLink } from "@/components/ui/buttons";
import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getI18n } from "@/i18n/server";

// Rendered inside the [lang] root layout, which has no page chrome, so it adds the header and footer.
export default async function NotFound() {
  const { m, l } = await getI18n();
  const t = m.pages.notFound;
  return (
    <>
      <Header />
      <main id="main" className="flex-1 pb-6 pt-8 md:pt-12">
        <div className="wrap py-10">
          <div className="badge">{t.badge}</div>
          <h1 className="h1 h1-page mb-4">{t.title}</h1>
          <p className="lede mb-6 max-w-[560px]">{t.text}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={l("/")} arrow>
              {t.home}
            </ButtonLink>
            <ButtonLink href={l("/specialities")} variant="outline">
              {t.specialities}
            </ButtonLink>
            <ButtonLink href={l("/enquiry")} variant="outline">
              {t.enquiry}
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
