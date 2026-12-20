import { ClipboardCheck, Plane, Send, Video } from "lucide-react";
import { getHowItWorks } from "@/content/journey";
import { getI18n } from "@/i18n/server";
import { ArrowLink } from "@/components/ui/buttons";

const stepIcons = {
  send: Send,
  video: Video,
  plan: ClipboardCheck,
  plane: Plane,
};

const river =
  "M0 170 C 80 170 90 150 130 150 C 250 150 300 110 430 110 C 560 110 600 190 730 190 C 860 190 900 130 1030 130 C 1100 130 1130 140 1152 140";

/** Where each step sits on the river, in % of the drawing (from the start side). */
const stops = [
  { x: 11.3, y: 44.1 },
  { x: 37.3, y: 32.4 },
  { x: 63.4, y: 55.9 },
  { x: 89.4, y: 38.2 },
];

/** "How it works": the four steps along a winding backwater (a vertical stream on phones). */
export async function JourneyRiver() {
  const { m, l } = await getI18n();
  const t = m.pages.home;
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="wrap pt-10 md:pt-14"
    >
      <div className="mb-8 text-center">
        <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-emerald-text">
          {t.howItWorks}
        </p>
        <h2
          id="how-heading"
          className="section-title text-[clamp(28px,3.4vw,40px)]"
        >
          {t.journeyTitle[0]}
          <span className="text-emerald-text ltr:italic">
            {t.journeyTitle[1]}
          </span>
        </h2>
      </div>

      <div className="relative lg:aspect-[1152/340]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1152 340"
          className="absolute inset-0 hidden h-full w-full rtl:-scale-x-100 lg:block"
        >
          <path
            d={river}
            fill="none"
            stroke="#bfe2d0"
            strokeWidth="58"
            strokeLinecap="round"
          />
          <path
            d={river}
            fill="none"
            stroke="#d6eee2"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            className="hs-flow"
            d={river}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeDasharray="4 12"
            strokeLinecap="round"
          />
          <g style={{ color: "#4f9e76" }}>
            <use href="#hsTiny" transform="translate(270 92) scale(1.6)" />
            <use href="#hsTiny" transform="translate(292 96) scale(1.2)" />
            <use href="#hsTiny" transform="translate(600 228) scale(1.7)" />
            <use href="#hsTiny" transform="translate(880 112) scale(1.5)" />
            <use href="#hsTiny" transform="translate(902 116) scale(1.1)" />
          </g>
        </svg>

        <ol className="relative grid gap-6 before:absolute before:bottom-6 before:start-[30px] before:top-6 before:w-3 before:rounded-full before:bg-[#bfe2d0] lg:block lg:h-full lg:before:hidden">
          {getHowItWorks(m).map((step, i) => {
            const Icon = stepIcons[step.icon];
            return (
              <li
                key={step.title}
                style={{
                  insetInlineStart: `${stops[i].x}%`,
                  top: `${stops[i].y}%`,
                }}
                className="static flex items-center gap-4 lg:absolute lg:w-[240px] lg:-translate-y-[50px] lg:flex-col lg:gap-3 lg:text-center ltr:lg:-translate-x-1/2 rtl:lg:translate-x-1/2"
              >
                <span className="relative grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full border-[3px] border-emerald-text bg-white text-emerald-text lg:h-[100px] lg:w-[100px]">
                  <Icon
                    className="h-7 w-7 lg:h-9 lg:w-9"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="absolute -end-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-amber text-[13px] font-bold text-forest">
                    {i + 1}
                  </span>
                </span>
                <span>
                  <strong className="block text-[16.5px] text-forest">
                    {step.title}
                  </strong>
                  <span className="block text-sm text-ink-muted">
                    {step.text}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 text-center lg:mt-4">
        <ArrowLink href={l("/patient-journey")}>{t.fullJourney}</ArrowLink>
      </div>
    </section>
  );
}
