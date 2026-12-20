import { Hospital, Leaf, Plane, UserPlus } from "lucide-react";
import { ArrowLink } from "@/components/ui/buttons";

/** "Why Kerala" cards from the home page concept, led by the Ayurveda card. */
export function WhyKeralaSection() {
  return (
    <section id="kerala" aria-labelledby="kerala-heading" className="mb-2 mt-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="kerala-heading" className="section-title">
          Why Kerala
        </h2>
        <ArrowLink href="/why-kerala">More about Kerala</ArrowLink>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <article className="card flex flex-col border-ayur-line bg-ayur p-[22px] md:col-span-2 lg:col-span-1">
          <span className="icon-tile mb-3.5 bg-white text-ayur-ink">
            <Leaf size={20} aria-hidden="true" />
          </span>
          <h3 className="mb-1.5 text-xl font-bold text-forest">The home of Ayurveda</h3>
          <p className="mb-3 text-[15px] text-ink-2">
            Kerala is known worldwide for authentic Ayurveda and wellness, with healing traditions passed down for
            centuries and Ayurveda centres classified by Kerala Tourism.
          </p>
          <ArrowLink href="/specialities#wellness-ayurveda" className="mt-auto">
            Explore Wellness &amp; Ayurveda
          </ArrowLink>
        </article>
        {[
          {
            title: "Accredited hospitals",
            text: "JCI- and NABH-accredited hospitals with experienced specialists.",
            Icon: Hospital,
          },
          {
            title: "Skilled nursing",
            text: "A deep, highly trained nursing workforce known around the world.",
            Icon: UserPlus,
          },
          {
            title: "Calm recovery, easy access",
            text: "Coastal and backwater surroundings for recovery, and direct flights from across the world.",
            Icon: Plane,
          },
        ].map(({ title, text, Icon }) => (
          <article key={title} className="card flex flex-col p-[22px]">
            <span className="icon-tile mb-3.5">
              <Icon size={20} aria-hidden="true" />
            </span>
            <h3 className="mb-1.5 text-[17px] font-bold text-forest">{title}</h3>
            <p className="text-[15px] text-ink-2">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
