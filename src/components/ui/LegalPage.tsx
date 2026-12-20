import type { ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { Note, PageHero } from "./blocks";

/*
 * Privacy and Terms are drafts written from the business explainer.
 * A lawyer must review them before launch; then set `isDraft` to false
 * and fill in the TODOs (legal entity, address, grievance officer).
 */
export function LegalPage({
  crumb,
  title,
  updated,
  isDraft = true,
  children,
}: {
  crumb: string;
  title: string;
  updated: string;
  isDraft?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="wrap">
      <PageHero crumb={crumb} badge={crumb} title={title}>
        Last updated: {updated}
      </PageHero>
      {isDraft && (
        <Note tone="amber" className="mt-2 max-w-[820px]" icon={<TriangleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />}>
          <strong>Draft for review.</strong> This page is being reviewed and may change before HealScape launches.
        </Note>
      )}
      <article className="prose-legal card mt-6 max-w-[820px] px-5 py-6 md:px-9 md:py-8">{children}</article>
    </div>
  );
}
