import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service",
  description: "The terms that apply when you use the HealScape website and medical navigation and coordination services.",
};

// DRAFT: needs legal review before launch. TODO: legal entity name, registered address,
// governing law and jurisdiction, fee and refund terms once decided.
export default function TermsPage() {
  return (
    <LegalPage crumb="Terms of Service" title="Terms of Service" updated="December 2026 (draft)">
      <p>
        These terms apply when you use the HealScape website or our medical navigation and coordination services. By
        contacting us or using our services, you agree to them.
      </p>

      <h2>1. What HealScape does</h2>
      <p>
        HealScape is a medical navigation and coordination service based in {site.location}. We review enquiries, tell you
        which reports to send, match your case to suitable specialists and accredited hospitals, arrange video
        consultations, share treatment plans and preliminary cost estimates, and help with travel, visas, admission and
        accommodation.
      </p>

      <h2>2. What HealScape does not do</h2>
      <ul>
        <li>We do not diagnose any condition, prescribe or change medicines, or make treatment decisions.</li>
        <li>We do not guarantee treatment outcomes or final costs.</li>
        <li>We do not handle medical emergencies.</li>
      </ul>
      <p>
        All clinical decisions are made by qualified specialists and the treating hospital, who are responsible for the
        medical care they provide. Information on this website is general and is not medical advice.
      </p>

      <h2>3. Not for emergencies</h2>
      <p>
        If you need urgent medical help, contact your local emergency services or go to the nearest hospital. Do not wait
        for a reply from us.
      </p>

      <h2>4. Estimates and fees</h2>
      <ul>
        <li>Coordination fees are explained to you in advance, before you commit.</li>
        <li>Consultation fees are shared with you before you book a video consultation.</li>
        <li>
          Treatment costs are preliminary estimates. The treating hospital confirms the final plan and cost after
          examining you in person, and you pay the hospital directly for treatment unless agreed otherwise in writing.
        </li>
      </ul>

      <h2>5. Your choices</h2>
      <p>
        There is no obligation to travel. You can stop at any point before travel. If you go ahead, the treating hospital
        will ask for your consent to treatment directly.
      </p>

      <h2>6. Your responsibilities</h2>
      <ul>
        <li>Give accurate and complete information, and tell us about changes to your condition.</li>
        <li>Hold a valid passport, give us accurate details for your visa application, and arrange your own travel insurance.</li>
        <li>Follow the advice of your treating doctors and hospital.</li>
      </ul>

      <h2>7. Translation</h2>
      <p>
        Video consultations may use automatic live speech translation, which can make mistakes. We tell you before it is
        used and recommend a professional interpreter for consent and other important decisions.
      </p>

      <h2>8. Third-party providers</h2>
      <p>
        Hospitals, specialists, hotels, transport companies and other providers are independent of HealScape. They are
        responsible for their own services, terms and fees.
      </p>

      <h2>9. Liability</h2>
      <p>
        To the extent the law allows, HealScape is not liable for medical outcomes, for the acts or omissions of
        independent providers, or for losses caused by events outside our control, such as travel disruption or visa
        decisions. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>10. Privacy</h2>
      <p>
        How we handle your personal and medical information is explained in our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>11. Changes and contact</h2>
      <p>
        We may update these terms and will show the date of the latest version above. These terms are governed by the
        laws of India. Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
