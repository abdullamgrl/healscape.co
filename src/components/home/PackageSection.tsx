import { Check } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { enquiryLink } from "@/lib/links";
import { ButtonLink } from "@/components/ui/buttons";

/** "One complete package" panel from the home page concept. */
export async function PackageSection() {
  const { m, locale } = await getI18n();
  const t = m.pages.package;
  return (
    <section
      id="package"
      aria-labelledby="package-heading"
      className="mt-11 grid scroll-mt-[90px] gap-8 rounded-[var(--radius-panel)] bg-forest px-5 py-[26px] text-[#e7f3ee] md:p-9 lg:grid-cols-[0.85fr_1.15fr]"
    >
      <div>
        <span className="badge border-mint/40 bg-white/[0.08] text-mint">
          {t.badge}
        </span>
        <h2
          id="package-heading"
          className="mb-3 mt-3 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[30px]"
        >
          {t.title}
        </h2>
        <p className="mb-5 text-base text-mist">{t.text}</p>
        <ButtonLink
          href={enquiryLink({
            topic: "Complete package quote",
            path: "/",
            locale,
          })}
          arrow
          className="bg-amber text-forest hover:bg-[#f5c264]"
        >
          {t.cta}
        </ButtonLink>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {t.items.map(({ title, text }) => (
          <div
            key={title}
            className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4"
          >
            <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-mint text-forest">
              <Check size={16} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-1 mt-0.5 text-base font-bold text-white">
                {title}
              </h3>
              <p className="text-sm leading-[1.45] text-mist">{text}</p>
            </div>
          </div>
        ))}
        <p className="border-t border-white/[0.12] pt-3.5 text-[13.5px] text-[#a9cfc0] sm:col-span-2">
          {t.note}
        </p>
      </div>
    </section>
  );
}
