import Image from "next/image";
import Link from "next/link";
import type { Specialist } from "@/content/specialists";
import { getI18n } from "@/i18n/server";
import { enquiryLink } from "@/lib/links";
import { ArrowLink } from "@/components/ui/buttons";

/** Full profile card, as in the home page concept. */
export async function SpecialistCard({
  specialist,
  enquiryPath = "/enquiry",
  className,
}: {
  specialist: Specialist;
  enquiryPath?: "/enquiry" | "/";
  className?: string;
}) {
  const { m, locale } = await getI18n();
  return (
    <article
      id={specialist.id}
      className={`card grid items-start gap-[18px] p-[22px] sm:grid-cols-[120px_1fr] ${className ?? ""}`}
    >
      <Image
        src={specialist.photoSrc}
        alt={specialist.photoAlt}
        width={120}
        height={146}
        className="h-[136px] w-[112px] rounded-[10px] border border-line bg-strip object-cover object-top sm:h-[146px] sm:w-[120px]"
      />
      <div>
        <div className="eyebrow mb-1.5 text-[14px] leading-snug whitespace-pre-line">{specialist.eyebrow}</div>
        <h3 className="mb-0.5 text-[17px] font-bold text-forest">{specialist.name}</h3>
        <div className="mb-2.5 text-sm text-ink-muted">{specialist.role}</div>
        <ul className="mb-3.5 grid gap-[5px] text-sm text-ink-2">
          {specialist.credentials.map((c) => (
            <li
              key={c}
              className="relative ps-3.5 before:absolute before:start-0 before:top-[0.62em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-emerald"
            >
              {c}
            </li>
          ))}
        </ul>
        <ArrowLink href={enquiryLink({ topic: specialist.enquiryTopic, path: enquiryPath, locale })}>
          {m.specialistCard.requestConsultation}
        </ArrowLink>
      </div>
    </article>
  );
}

/** Compact row used inside a speciality block. */
export async function SpecialistMini({ specialist }: { specialist: Specialist }) {
  const { m, l } = await getI18n();
  return (
    <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-line bg-white px-4 py-3.5">
      <Image
        src={specialist.photoSrc}
        alt={specialist.photoAlt}
        width={56}
        height={66}
        className="h-[66px] w-14 rounded-lg object-cover object-top"
      />
      <div>
        <strong className="block text-[15px] text-forest">{specialist.name}</strong>
        <span className="text-sm text-ink-muted">{specialist.summary}</span>
        <div>
          <Link href={l(`/specialists#${specialist.id}`)} className="text-sm font-semibold text-emerald-text">
            {m.specialistCard.viewProfile} <span className="inline-block rtl:-scale-x-100">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
