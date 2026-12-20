import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/blocks";
import { EnquirySection } from "@/components/enquiry/EnquirySection";

export const metadata: Metadata = {
  alternates: { canonical: "/enquiry" },
  title: "Start Your Enquiry",
  description:
    "Tell HealScape about your case and preferred language. We'll reply with next steps and which reports to send, with no obligation to travel.",
};

export default function EnquiryPage() {
  return (
    <div className="wrap">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Start Your Enquiry" }]} />
      <div className="-mt-6">
        <EnquirySection headingLevel="h1" />
      </div>
    </div>
  );
}
