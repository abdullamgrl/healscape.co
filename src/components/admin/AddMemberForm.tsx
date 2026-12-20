"use client";

import { useActionState } from "react";
import { addTeamMember, type TeamFormState } from "@/app/admin/actions";
import { SubmitButton } from "./SubmitButton";

export function AddMemberForm() {
  const [state, action] = useActionState<TeamFormState, FormData>(addTeamMember, { status: "idle" });
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-[1fr_1.3fr_auto_auto] sm:items-end">
      <div className="field">
        <label htmlFor="m-name">Name</label>
        <input id="m-name" name="name" required maxLength={80} placeholder="e.g. Anjali" />
      </div>
      <div className="field">
        <label htmlFor="m-email">Email</label>
        <input id="m-email" name="email" type="email" required placeholder="name@healscape.co" />
      </div>
      <div className="field">
        <label htmlFor="m-role">Role</label>
        <select id="m-role" name="role" defaultValue="COORDINATOR">
          <option value="COORDINATOR">Coordinator</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>
      <SubmitButton pendingLabel="Adding…" className="btn btn-primary">
        Add
      </SubmitButton>
      {state.status !== "idle" && (
        <p role="status" className={`text-sm sm:col-span-4 ${state.status === "ok" ? "text-emerald-text" : "text-[#a2321f]"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
