import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Search, UserRound } from "lucide-react";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import {
  NEEDS_REPLY_HOURS,
  OPEN_STATUSES,
  STATUS_LABEL,
  enquiryReference,
  formatDateTime,
  parseReference,
  timeAgo,
} from "@/lib/admin/labels";
import { StatusPill } from "@/components/admin/StatusPill";
import type { Prisma } from "@/generated/prisma/client";
import type { EnquiryStatus } from "@/generated/prisma/enums";

export const metadata: Metadata = { title: "Enquiries" };

const PAGE_SIZE = 25;
const VIEWS = ["open", "NEW", "CONTACTED", "IN_PROGRESS", "CLOSED", "SPAM", "all"] as const;
type View = (typeof VIEWS)[number];
const VIEW_LABEL: Record<View, string> = { open: "Open", all: "All", ...STATUS_LABEL };

type Search = PageProps<"/admin">["searchParams"];

export default function EnquiriesPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <EnquiryList searchParams={searchParams} />
    </Suspense>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

async function EnquiryList({ searchParams }: { searchParams: Search }) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const view: View = (VIEWS as readonly string[]).includes(one(sp.view)) ? (one(sp.view) as View) : "open";
  const q = one(sp.q).trim().slice(0, 100);
  const who = ["mine", "unassigned"].includes(one(sp.who)) ? one(sp.who) : "";
  const page = Math.max(1, Math.min(1000, Number.parseInt(one(sp.page), 10) || 1));

  const where: Prisma.EnquiryWhereInput = {};
  if (view === "open") where.status = { in: OPEN_STATUSES };
  else if (view !== "all") where.status = view as EnquiryStatus;
  if (who === "mine") where.assignedToId = admin.id;
  if (who === "unassigned") where.assignedToId = null;
  if (q) {
    const ref = parseReference(q);
    const contains = { contains: q, mode: "insensitive" as const };
    where.OR = [{ name: contains }, { email: contains }, { phone: contains }, { country: contains }];
    // A reference (HS-7F3A2C) is the start of the ID: match the range of IDs starting with it.
    if (ref) where.OR.push({ id: { gte: `${ref}00-0000-0000-0000-000000000000`, lte: `${ref}ff-ffff-ffff-ffff-ffffffffffff` } });
  }

  const db = getDb();
  const [rows, total, counts] = await Promise.all([
    db.enquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        createdAt: true,
        status: true,
        name: true,
        country: true,
        topic: true,
        speciality: true,
        assignedTo: { select: { name: true } },
        _count: { select: { activity: { where: { kind: "NOTE" } } } },
      },
    }),
    db.enquiry.count({ where }),
    db.enquiry.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  const countOf = (s: EnquiryStatus) => counts.find((c) => c.status === s)?._count._all ?? 0;
  const viewCount = (v: View) =>
    v === "open" ? OPEN_STATUSES.reduce((n, s) => n + countOf(s), 0) : v === "all" ? counts.reduce((n, c) => n + c._count._all, 0) : countOf(v);

  const now = new Date();
  const href = (changes: Record<string, string | number>) => {
    const p = new URLSearchParams();
    const merged = { view, q, who, page: 1, ...changes };
    for (const [k, v] of Object.entries(merged)) if (v && !(k === "page" && v === 1) && !(k === "view" && v === "open")) p.set(k, String(v));
    const s = p.toString();
    return s ? `/admin?${s}` : "/admin";
  };
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-bold tracking-[-0.02em] text-forest">Enquiries</h1>
          <p className="text-[14px] text-ink-muted">
            {countOf("NEW")} new · {viewCount("open")} open · {viewCount("all")} in total
          </p>
        </div>
      </div>

      <nav aria-label="Filter by status" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {VIEWS.map((v) => {
          const active = v === view;
          return (
            <Link
              key={v}
              href={href({ view: v })}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[14px] font-semibold no-underline ring-1 ${
                active ? "bg-forest text-white ring-forest" : "bg-white text-ink-2 ring-line hover:ring-line-strong"
              }`}
            >
              {VIEW_LABEL[v]} <span className={active ? "text-mint" : "text-ink-muted"}>{viewCount(v)}</span>
            </Link>
          );
        })}
      </nav>

      <form action="/admin" method="get" className="flex flex-wrap gap-2" role="search">
        {view !== "open" && <input type="hidden" name="view" value={view} />}
        <label className="relative min-w-[220px] flex-1">
          <span className="sr-only">Search enquiries</span>
          <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Name, email, phone, country or reference (HS-…)"
            className="h-[44px] w-full rounded-[10px] border border-line-strong bg-white pl-9 pr-3 text-[15px]"
          />
        </label>
        <label>
          <span className="sr-only">Assigned to</span>
          <select name="who" defaultValue={who} className="h-[44px] rounded-[10px] border border-line-strong bg-white px-3 text-[15px]">
            <option value="">Everyone&apos;s</option>
            <option value="mine">Assigned to me</option>
            <option value="unassigned">Unassigned</option>
          </select>
        </label>
        <button type="submit" className="btn btn-primary min-h-[44px] py-2">
          Search
        </button>
        {(q || who) && (
          <Link href={href({ q: "", who: "" })} className="btn btn-outline min-h-[44px] py-2">
            Clear
          </Link>
        )}
      </form>

      {rows.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-dashed border-line-strong bg-white p-10 text-center text-ink-muted">
          {q || who ? "No enquiries match your search." : `No ${VIEW_LABEL[view].toLowerCase()} enquiries.`}
        </div>
      ) : (
        <ul className="grid gap-2.5">
          {rows.map((e) => {
            const ageHours = (now.getTime() - e.createdAt.getTime()) / 3_600_000;
            const needsReply = e.status === "NEW" && ageHours >= NEEDS_REPLY_HOURS;
            return (
              <li key={e.id}>
                <Link
                  href={`/admin/enquiries/${e.id}`}
                  className={`grid gap-x-4 gap-y-1.5 rounded-[14px] border bg-white px-4 py-3.5 text-ink no-underline transition-colors hover:border-emerald sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_auto] sm:items-center ${
                    needsReply ? "border-amber" : "border-line"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-[16px] font-bold text-forest">{e.name}</span>
                      <StatusPill status={e.status} />
                      {needsReply && (
                        <span className="rounded-full bg-[#f6e3df] px-2 py-0.5 text-[12px] font-bold text-[#a2321f]">Needs reply</span>
                      )}
                    </div>
                    <div className="mt-0.5 text-[13.5px] text-ink-muted">
                      {e.country} · <span className="font-mono">{enquiryReference(e.id)}</span>
                    </div>
                  </div>
                  <div className="min-w-0 text-[14px] text-ink-2">
                    <div className="truncate font-semibold text-ink">{e.topic}</div>
                    <div className="truncate">{e.speciality ?? "Speciality not sure yet"}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-muted sm:justify-end sm:text-right">
                    <span className="inline-flex items-center gap-1" title="Assigned to">
                      <UserRound size={14} aria-hidden="true" />
                      {e.assignedTo?.name ?? "Unassigned"}
                    </span>
                    {e._count.activity > 0 && (
                      <span>
                        {e._count.activity} note{e._count.activity === 1 ? "" : "s"}
                      </span>
                    )}
                    <time dateTime={e.createdAt.toISOString()} title={formatDateTime(e.createdAt)} className="font-semibold text-ink-2">
                      {timeAgo(e.createdAt, now)}
                    </time>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-between text-[14px]">
          {page > 1 ? (
            <Link href={href({ page: page - 1 })} className="btn btn-outline btn-sm">
              ← Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="text-ink-muted">
            Page {page} of {pages}
          </span>
          {page < pages ? (
            <Link href={href({ page: page + 1 })} className="btn btn-outline btn-sm">
              Older →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="grid gap-3" aria-busy="true" aria-label="Loading enquiries">
      <div className="h-8 w-48 animate-pulse rounded bg-line" />
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-[74px] animate-pulse rounded-[14px] bg-white ring-1 ring-line" />
      ))}
    </div>
  );
}
