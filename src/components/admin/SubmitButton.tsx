"use client";

import { useFormStatus } from "react-dom";

/** A submit button that shows a pending label and can't be pressed twice. */
export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  className = "btn btn-primary",
  name,
  value,
  title,
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
  name?: string;
  value?: string;
  title?: string;
}) {
  const { pending, data } = useFormStatus();
  // With several buttons in one form, only the pressed one shows the pending label.
  const pressed = pending && (!name || data?.get(name) === value);
  return (
    <button type="submit" className={className} disabled={pending} name={name} value={value} title={title}>
      {pressed ? pendingLabel : children}
    </button>
  );
}
