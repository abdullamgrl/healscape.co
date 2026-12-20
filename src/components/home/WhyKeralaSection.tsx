import { Hospital, Leaf, Plane, UserPlus } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { ArrowLink } from "@/components/ui/buttons";

const cardIcons = [Hospital, UserPlus, Plane];

/** "Why Kerala" cards from the home page concept, led by the Ayurveda card. */
export async function WhyKeralaSection() {
  const { m, l } = await getI18n();
  const t = m.pages.keralaSection;
  return (
    <section id="kerala" aria-labelledby="kerala-heading" className="mb-2 mt-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="kerala-heading" className="section-title">
          {t.title}
        </h2>
        <ArrowLink href={l("/why-kerala")}>{t.more}</ArrowLink>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <article className="card flex flex-col border-ayur-line bg-ayur p-[22px] md:col-span-2 lg:col-span-1">
          <span className="icon-tile mb-3.5 bg-white text-ayur-ink">
            <Leaf size={20} aria-hidden="true" />
          </span>
          <h3 className="mb-1.5 text-xl font-bold text-forest">{t.ayurvedaTitle}</h3>
          <p className="mb-3 text-[15px] text-ink-2">{t.ayurvedaText}</p>
          <ArrowLink href={l("/specialities#wellness-ayurveda")} className="mt-auto">
            {t.ayurvedaLink}
          </ArrowLink>
        </article>
        {t.cards.map(({ title, text }, i) => {
          const Icon = cardIcons[i];
          return (
            <article key={title} className="card flex flex-col p-[22px]">
              <span className="icon-tile mb-3.5">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mb-1.5 text-[17px] font-bold text-forest">{title}</h3>
              <p className="text-[15px] text-ink-2">{text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
