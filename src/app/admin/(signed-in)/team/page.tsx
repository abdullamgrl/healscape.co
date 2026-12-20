import type { Metadata } from "next";
import { Suspense } from "react";
import { getDb } from "@/lib/db";
import { requireTeamAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/labels";
import { setMemberActive, setMemberRole } from "@/app/admin/actions";
import { AddMemberForm } from "@/components/admin/AddMemberForm";
import { SubmitButton } from "@/components/admin/SubmitButton";

export const metadata: Metadata = { title: "Team" };

export default function TeamPage() {
  return (
    <Suspense fallback={<div className="h-[300px] animate-pulse rounded-[var(--radius-card)] bg-white ring-1 ring-line" />}>
      <Team />
    </Suspense>
  );
}

async function Team() {
  const admin = await requireTeamAdmin();
  const members = await getDb().teamMember.findMany({
    orderBy: [{ active: "desc" }, { name: "asc" }],
    include: { _count: { select: { assigned: { where: { status: { in: ["NEW", "CONTACTED", "IN_PROGRESS"] } } } } } },
  });

  return (
    <div className="grid gap-5">
      <div>
        <h1 className="text-[26px] font-bold tracking-[-0.02em] text-forest">Team</h1>
        <p className="max-w-[640px] text-[14.5px] text-ink-2">
          People here can sign in at <strong>healscape.co/admin</strong> with a link sent to their email. Coordinators manage
          enquiries; admins can also manage the team.
        </p>
      </div>

      <section className="rounded-[var(--radius-card)] border border-line bg-white p-5">
        <h2 className="mb-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-emerald-text">Add a team member</h2>
        <AddMemberForm />
      </section>

      <ul className="grid gap-2.5">
        {members.map((m) => {
          const self = m.id === admin.id;
          return (
            <li
              key={m.id}
              className={`flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[14px] border border-line bg-white px-4 py-3.5 ${m.active ? "" : "opacity-60"}`}
            >
              <div className="min-w-[220px] flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[16px] font-bold text-forest">{m.name}</span>
                  {self && <span className="rounded-full bg-strip px-2 py-0.5 text-[12px] font-bold text-emerald-text">You</span>}
                  {!m.active && <span className="rounded-full bg-line px-2 py-0.5 text-[12px] font-bold text-ink-2">Removed</span>}
                </div>
                <div className="text-[13.5px] text-ink-muted">
                  {m.email} · {m.lastLoginAt ? `last signed in ${formatDateTime(m.lastLoginAt)}` : "never signed in"} ·{" "}
                  {m._count.assigned} open enquir{m._count.assigned === 1 ? "y" : "ies"}
                </div>
              </div>
              {self ? (
                <span className="text-[14px] font-semibold text-ink-2">{m.role === "ADMIN" ? "Admin" : "Coordinator"}</span>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <form action={setMemberRole}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="role" value={m.role === "ADMIN" ? "COORDINATOR" : "ADMIN"} />
                    <SubmitButton pendingLabel="…" className="btn btn-outline btn-sm" title="Change role">
                      {m.role === "ADMIN" ? "Admin · make coordinator" : "Coordinator · make admin"}
                    </SubmitButton>
                  </form>
                  <form action={setMemberActive}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="active" value={m.active ? "false" : "true"} />
                    <SubmitButton pendingLabel="…" className={m.active ? "btn btn-sm bg-white text-[#a2321f] ring-1 ring-[#e9c3bb]" : "btn btn-primary btn-sm"}>
                      {m.active ? "Remove access" : "Restore access"}
                    </SubmitButton>
                  </form>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
