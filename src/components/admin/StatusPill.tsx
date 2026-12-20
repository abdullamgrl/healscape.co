import { STATUS_LABEL, STATUS_STYLE } from "@/lib/admin/labels";
import type { EnquiryStatus } from "@/generated/prisma/enums";

export function StatusPill({ status }: { status: EnquiryStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12.5px] font-bold ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
