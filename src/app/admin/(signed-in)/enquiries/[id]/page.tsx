import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MessageCircle, UserRound } from "lucide-react";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import { STATUS_LABEL, STATUS_ORDER, enquiryReference, formatDateTime, timeAgo } from "@/lib/admin/labels";
import { assignEnquiry, setEnquiryStatus } from "@/app/admin/actions";
import { StatusPill } from "@/components/admin/StatusPill";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { NoteForm } from "@/components/admin/NoteForm";

export const metadata: Metadata = { title: "Enquiry" };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function EnquiryPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  return (
    <Suspense fallback={<div className="h-[400px] animate-pulse rounded-[var(--radius-card)] bg-white ring-1 ring-line" />}>
      <EnquiryDetail params={params} />
    </Suspense>
  );
}

async function EnquiryDetail({ params }: { params: PageProps<"/admin/enquiries/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();
  const db = getDb();
  const [e, members] = await Promise.all([
    db.enquiry.findUnique({
      where: { id },
      include: {
        assignedTo: { select: { id: true, name: true } },
        activity: { orderBy: { createdAt: "desc" }, include: { member: { select: { name: true } } } },
      },
    }),
    db.teamMember.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!e) notFound();

  const now = new Date();
  const reference = enquiryReference(e.id);
  const digits = e.phone?.replace(/\D/g, "") ?? "";
  const whatsapp = digits.length >= 8 && digits.length <= 15 ? `https://wa.me/${digits}` : null;
  const firstName = e.name.trim().split(/\s+/)[0];
  const replyHref = e.email
    ? `mailto:${e.email}?subject=${encodeURIComponent(`Re: your HealScape enquiry (${reference})`)}&body=${encodeURIComponent(`Dear ${firstName},\n\n`)}`
    : null;

  const details: [string, React.ReactNode][] = [
    ["Email", e.email ? <a href={`mailto:${e.email}`} className="inline-link break-all">{e.email}</a> : "Not given"],
    ["Phone / WhatsApp", e.phone ?? "Not given"],
    ["Country", e.country],
    ["Enquiring about", e.topic],
    ["Speciality", e.speciality ?? "Not sure yet"],
    ["Preferred language", e.language ?? "Not given"],
    ["Sent from page", e.pagePath ?? "Unknown"],
    ["Received", formatDateTime(e.createdAt)],
    ["Privacy consent", formatDateTime(e.consentAt)],
    ["Team alert email", e.notifiedAt ? `Sent ${formatDateTime(e.notifiedAt)}` : "Not sent"],
    ["Patient confirmation", e.confirmedAt ? `Sent ${formatDateTime(e.confirmedAt)}` : "Not sent"],
  ];

  return (
    <div className="grid gap-5">
      <Link href="/admin" className="inline-flex w-fit items-center gap-1.5 text-[14px] font-semibold text-emerald-text no-underline hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> All enquiries
      </Link>

      <section className="rounded-[var(--radius-card)] bg-forest px-5 py-5 text-white sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-[26px] font-bold leading-tight tracking-[-0.02em]">{e.name}</h1>
          <StatusPill status={e.status} />
        </div>
        <p className="mt-1 text-[14.5px] text-mist">
          {e.country} · <span className="font-mono font-semibold text-mint">{reference}</span> · received {timeAgo(e.createdAt, now)}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {replyHref && (
            <a href={replyHref} className="btn btn-light btn-sm">
              <Mail size={16} aria-hidden="true" /> Reply by email
            </a>
          )}
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          )}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="grid gap-5">
          <Card title="Message">
            {e.message ? (
              <p className="whitespace-pre-wrap break-words text-[15.5px] leading-relaxed text-ink">{e.message}</p>
            ) : (
              <p className="text-ink-muted">No message.</p>
            )}
          </Card>

          <Card title="Notes & history">
            <NoteForm enquiryId={e.id} />
            <ol className="mt-5 grid gap-0">
              {e.activity.map((a) => (
                <li key={a.id} className="relative border-l-2 border-line pb-4 pl-4 last:pb-0">
                  <span
                    className={`absolute -left-[6px] top-1.5 h-2.5 w-2.5 rounded-full ${a.kind === "NOTE" ? "bg-amber" : "bg-emerald"}`}
                    aria-hidden="true"
                  />
                  <div className="text-[12.5px] text-ink-muted">
                    <span className="font-semibold text-ink-2">{a.member?.name ?? "Former team member"}</span> ·{" "}
                    <time dateTime={a.createdAt.toISOString()} title={formatDateTime(a.createdAt)}>
                      {timeAgo(a.createdAt, now)}
                    </time>
                  </div>
                  {a.kind === "NOTE" ? (
                    <p className="mt-1 whitespace-pre-wrap break-words rounded-[10px] bg-strip px-3 py-2 text-[14.5px] text-ink">{a.body}</p>
                  ) : (
                    <p className="mt-0.5 text-[14px] text-ink-2">{a.kind === "STATUS" ? `Status: ${a.body}` : a.body}</p>
                  )}
                </li>
              ))}
              <li className="relative border-l-2 border-line pl-4">
                <span className="absolute -left-[6px] top-1.5 h-2.5 w-2.5 rounded-full bg-forest" aria-hidden="true" />
                <div className="text-[12.5px] text-ink-muted">{formatDateTime(e.createdAt)}</div>
                <p className="mt-0.5 text-[14px] text-ink-2">Enquiry received from the website</p>
              </li>
            </ol>
          </Card>
        </div>

        <div className="grid gap-5">
          <Card title="Status">
            <form action={setEnquiryStatus} className="flex flex-wrap gap-2">
              <input type="hidden" name="id" value={e.id} />
              {STATUS_ORDER.map((s) =>
                s === e.status ? (
                  <span key={s} className="rounded-[10px] bg-forest px-3 py-2 text-[14px] font-semibold text-white" aria-current="true">
                    {STATUS_LABEL[s]} ✓
                  </span>
                ) : (
                  <SubmitButton
                    key={s}
                    name="status"
                    value={s}
                    pendingLabel="…"
                    className="rounded-[10px] bg-white px-3 py-2 text-[14px] font-semibold text-ink-2 ring-1 ring-line-strong hover:ring-forest disabled:opacity-60"
                  >
                    {STATUS_LABEL[s]}
                  </SubmitButton>
                ),
              )}
            </form>
          </Card>

          <Card title="Assigned to">
            <form action={assignEnquiry} className="flex gap-2">
              <input type="hidden" name="id" value={e.id} />
              <label className="relative flex-1">
                <span className="sr-only">Team member</span>
                <UserRound size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <select
                  name="memberId"
                  defaultValue={e.assignedTo?.id ?? ""}
                  key={e.assignedTo?.id ?? "none"}
                  className="h-[42px] w-full rounded-[10px] border border-line-strong bg-white pl-8 pr-2 text-[15px]"
                >
                  <option value="">Unassigned</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              <SubmitButton pendingLabel="…" className="btn btn-outline btn-sm min-h-[42px]">
                Save
              </SubmitButton>
            </form>
          </Card>

          <Card title="Details">
            <dl className="grid gap-0 text-[14px]">
              {details.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[130px_minmax(0,1fr)] gap-2 border-b border-line py-2 last:border-0">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="break-words font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] border border-line bg-white p-5">
      <h2 className="mb-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-emerald-text">{title}</h2>
      {children}
    </section>
  );
}
