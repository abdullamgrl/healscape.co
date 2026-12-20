import Image from "next/image";
import Link from "next/link";
import type { Specialist } from "@/content/specialists";
import { enquiryLink } from "@/lib/links";
import { ArrowLink } from "@/components/ui/buttons";

/** Full profile card, as in the home page concept. */
export function SpecialistCard({
  specialist,
  enquiryPath = "/enquiry",
  className,
}: {
  specialist: Specialist;
  enquiryPath?: "/enquiry" | "/";
  className?: string;
}) {
  return (
    <article
      id={specialist.id}
      className={`card grid items-start gap-[18px] p-[22px] sm:grid-cols-[120px_1fr] ${className ?? ""}`}
    >
      <Image
        src={specialist.photo.src}
        alt={specialist.photo.alt}
        width={120}
        height={146}
        className="h-[136px] w-[112px] rounded-[10px] border border-line bg-strip object-cover object-top sm:h-[146px] sm:w-[120px]"
      />
      <div>
        <div className="eyebrow mb-1">{specialist.eyebrow}</div>
        <h3 className="mb-0.5 text-[17px] font-bold text-forest">{specialist.name}</h3>
        <div className="mb-2.5 text-sm text-ink-muted">{specialist.role}</div>
        <ul className="mb-3.5 grid gap-[5px] text-sm text-ink-2">
          {specialist.credentials.map((c) => (
            <li
              key={c}
              className="relative pl-3.5 before:absolute before:left-0 before:top-[0.62em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-emerald"
            >
              {c}
            </li>
          ))}
        </ul>
        <ArrowLink href={enquiryLink({ topic: specialist.enquiryTopic, path: enquiryPath })}>
          Request a pre-travel consultation
        </ArrowLink>
      </div>
    </article>
  );
}

/** Compact row used inside a speciality block. */
export function SpecialistMini({ specialist }: { specialist: Specialist }) {
  return (
    <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-line bg-white px-4 py-3.5">
      <Image
        src={specialist.photo.src}
        alt={specialist.photo.alt}
        width={56}
        height={66}
        className="h-[66px] w-14 rounded-lg object-cover object-top"
      />
      <div>
        <strong className="block text-[15px] text-forest">{specialist.name}</strong>
        <span className="text-sm text-ink-muted">{specialist.summary}</span>
        <div>
          <Link href={`/specialists#${specialist.id}`} className="text-sm font-semibold text-emerald-text">
            View profile &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
