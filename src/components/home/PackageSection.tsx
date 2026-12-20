import { Check } from "lucide-react";
import { enquiryLink } from "@/lib/links";
import { ButtonLink } from "@/components/ui/buttons";

const included = [
  {
    title: "Specialist review & consultation",
    text: "Your reports reviewed by a specialist, and a video consultation in your language.",
  },
  {
    title: "Hospital & treatment coordination",
    text: "Hospital choice, admission and appointments arranged for you.",
  },
  {
    title: "Medical visa assistance",
    text: "Help with your e-Medical or e-Ayush visa application, for you and your attendants.",
  },
  { title: "Flights & airport transfers", text: "Flight bookings, plus pickup and drop at Kochi airport." },
  {
    title: "Accommodation",
    text: "Hotels, serviced apartments or recovery stays near your hospital, for you and your family.",
  },
  {
    title: "On-ground support",
    text: "A coordinator throughout your stay, plus optional Ayurveda recovery programmes.",
  },
];

/** "One complete package" panel from the home page concept. */
export function PackageSection() {
  return (
    <section
      id="package"
      aria-labelledby="package-heading"
      className="mt-11 grid scroll-mt-[90px] gap-8 rounded-[var(--radius-panel)] bg-forest px-5 py-[26px] text-[#e7f3ee] md:p-9 lg:grid-cols-[0.85fr_1.15fr]"
    >
      <div>
        <span className="badge border-mint/40 bg-white/[0.08] text-mint">One complete package</span>
        <h2
          id="package-heading"
          className="mb-3 mt-3 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[30px]"
        >
          Treatment, visa, travel and stay, all arranged by one team
        </h2>
        <p className="mb-5 text-base text-mist">
          You get one plan, one package quote and one coordinator, from your first message until you&rsquo;re back
          home.
        </p>
        <ButtonLink
          href={enquiryLink({ topic: "Complete package quote", path: "/" })}
          arrow
          className="bg-amber text-forest hover:bg-[#f5c264]"
        >
          Get your package quote
        </ButtonLink>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {included.map(({ title, text }) => (
          <div
            key={title}
            className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4"
          >
            <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-mint text-forest">
              <Check size={16} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-1 mt-0.5 text-base font-bold text-white">{title}</h3>
              <p className="text-sm leading-[1.45] text-mist">{text}</p>
            </div>
          </div>
        ))}
        <p className="border-t border-white/[0.12] pt-3.5 text-[13.5px] text-[#a9cfc0] sm:col-span-2">
          Package quotes include the treating hospital&rsquo;s preliminary estimate; the hospital confirms final treatment
          costs after examining you. Visa decisions are made by the Indian authorities.
        </p>
      </div>
    </section>
  );
}
