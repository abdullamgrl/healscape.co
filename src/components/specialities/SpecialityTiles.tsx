import Link from "next/link";
import { getSpecialities } from "@/content/specialities";
import { getI18n } from "@/i18n/server";
import { SpecialityIcon } from "@/components/ui/icons";

/** Grid of speciality tiles. `anchorsOnly` links within the specialities page. */
export async function SpecialityTiles({ anchorsOnly = false, className }: { anchorsOnly?: boolean; className?: string }) {
  const { m, l } = await getI18n();
  const specialities = getSpecialities(m);
  return (
    <div className={`grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 ${className ?? ""}`}>
      {specialities.map((s, i) => {
        const wellness = s.kind === "wellness";
        // A wellness tile at the end of the grid fills the whole last row, as in the concept.
        const spanRow = wellness && i === specialities.length - 1 ? "sm:col-span-full" : "";
        return (
          <Link
            key={s.id}
            href={anchorsOnly ? `#${s.id}` : l(`/specialities#${s.id}`)}
            className={`card flex items-center gap-3.5 px-[18px] py-4 text-inherit no-underline transition hover:-translate-y-0.5 hover:border-emerald ${
              wellness ? "border-ayur-line bg-ayur" : ""
            } ${spanRow}`}
          >
            <span className={`icon-tile ${wellness ? "bg-white text-ayur-ink" : ""}`}>
              <SpecialityIcon id={s.id} />
            </span>
            <span>
              <strong className="block text-base text-forest">{s.name}</strong>
              <small className="block text-[13.5px] text-ink-muted">{s.covers}</small>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
