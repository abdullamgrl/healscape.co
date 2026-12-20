import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { Breadcrumb } from "@/components/ui/blocks";
import { EnquirySection } from "@/components/enquiry/EnquirySection";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return pageMetadata("/enquiry", m.pages.enquiry.metaTitle, m.pages.enquiry.metaDescription);
}

export default async function EnquiryPage() {
  const { m } = await getI18n();
  return (
    <div className="wrap">
      <Breadcrumb items={[{ label: m.pages.enquiry.crumb }]} />
      <div className="-mt-6">
        <EnquirySection headingLevel="h1" />
      </div>
    </div>
  );
}
