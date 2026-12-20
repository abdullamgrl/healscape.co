"use client";

import { addNote } from "@/app/admin/actions";
import { SubmitButton } from "./SubmitButton";

/** React resets the form after the action finishes, so the box empties once the note is saved. */
export function NoteForm({ enquiryId }: { enquiryId: string }) {
  return (
    <form action={addNote} className="grid gap-2">
      <input type="hidden" name="id" value={enquiryId} />
      <label htmlFor="note-body" className="sr-only">
        Add an internal note
      </label>
      <textarea
        id="note-body"
        name="body"
        required
        maxLength={4000}
        rows={3}
        placeholder="Add an internal note, e.g. Reports received, sent to Dr. Varma for review"
        className="w-full rounded-[10px] border border-line-strong bg-white px-3 py-2.5 text-[15px]"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12.5px] text-ink-muted">Only the team sees notes. The patient never does.</span>
        <SubmitButton pendingLabel="Adding…" className="btn btn-primary btn-sm">
          Add note
        </SubmitButton>
      </div>
    </form>
  );
}
