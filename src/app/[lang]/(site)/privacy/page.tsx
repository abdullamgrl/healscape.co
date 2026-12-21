import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description:
    "How HealScape collects, uses, shares and protects your personal and medical information, and your rights over it.",
};

// DRAFT: needs legal review before launch (Digital Personal Data Protection Act, 2023, and the
// laws of the countries patients come from). TODO: legal entity name, address, grievance officer.
export default function PrivacyPage() {
  return (
    <LegalPage crumb="Privacy Policy" title="Privacy Policy" updated="December 2026 (draft)">
      <p>
        HealScape (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a medical navigation and coordination service based in{" "}
        {site.location}. This policy explains what information we collect when you contact us or use our services, why we
        collect it, who we share it with, and the choices you have. We do not diagnose or treat, and we do not sell your
        information.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Contact details:</strong> your name, country of residence, phone number, email address and preferred
          language.
        </li>
        <li>
          <strong>Health information you choose to share:</strong> a description of your condition, medical reports, scan
          and imaging files, medication lists and treatment history.
        </li>
        <li>
          <strong>Travel details:</strong> passport and visa information, travel dates and details of anyone travelling
          with you, when you ask us to help with travel.
        </li>
        <li>
          <strong>Messages and call records:</strong> your messages to us and the written summaries we prepare after
          video consultations.
        </li>
        <li>
          <strong>Basic website data:</strong> technical information such as browser type and pages visited, used to keep
          the website working and secure.
        </li>
      </ul>

      <h2>2. Why we use it</h2>
      <p>We use your information only to:</p>
      <ul>
        <li>reply to your enquiry and tell you which reports we need;</li>
        <li>match your case to suitable specialists and accredited hospitals and arrange reviews and consultations;</li>
        <li>prepare treatment plans and preliminary cost estimates with the specialists and hospitals involved;</li>
        <li>help with visas, admission, transfers and accommodation if you decide to travel;</li>
        <li>support you and your family during treatment and with follow-up;</li>
        <li>meet our legal obligations.</li>
      </ul>
      <p>
        We process your information on the basis of your consent, which you give when you send us an enquiry or reports.
        You can withdraw it at any time (see section 7).
      </p>

      <h2>3. Who we share it with</h2>
      <p>
        Your medical records are shared <strong>only with the specialists and hospitals involved in your case</strong>,
        and only with your consent. We confirm the doctor and hospital with you before anything is booked.
      </p>
      <p>
        We also use trusted service providers to run our service, such as email, messaging (WhatsApp), video calls
        and secure storage. They process information on our behalf and only for these purposes. We may
        disclose information if the law requires it.
      </p>

      <h2>4. Video consultations and translation</h2>
      <p>
        Video consultations take place by video call and may use automatic live speech translation. We always tell you before
        translation is used. Automatic translation can make mistakes, so for important decisions such as consent to
        treatment we recommend a professional interpreter and can help arrange one. A HealScape coordinator joins each
        call.
      </p>

      <h2>5. How we protect it</h2>
      <p>
        We limit access to your information to the people who need it to coordinate your case, and we use reputable
        providers with appropriate security measures. Please send medical reports only through the channels we give you.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep your information for as long as we need it to coordinate your care and follow-up, and to meet legal
        requirements. If you do not go ahead, we delete or anonymise enquiry records after a reasonable period, unless
        you ask us to keep them.
      </p>

      <h2>7. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what information we hold about you and how we use it;</li>
        <li>correct or update your information;</li>
        <li>delete your information, where we are not required to keep it;</li>
        <li>withdraw your consent, which stops further coordination of your case;</li>
        <li>handle a complaint about how we use your information.</li>
      </ul>
      <p>
        To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a>. If you are not satisfied with our
        response, you may also contact the data protection authority in your country.
      </p>

      <h2>8. International patients</h2>
      <p>
        HealScape is based in India, and your information is processed in India and by our service providers, who may
        store data in other countries. By contacting us, you understand that your information will be handled as
        described in this policy.
      </p>

      <h2>9. Not for emergencies</h2>
      <p>
        Please do not use our website, email or WhatsApp for medical emergencies. Contact your local emergency services
        instead.
      </p>

      <h2>10. Cookies and visit statistics</h2>
      <p>
        Our public website does not use cookies or advertising trackers. We may count visits with Vercel Web
        Analytics, which works without cookies and gives us totals only, such as the pages viewed and the visitor&rsquo;s
        country. If you close the language suggestion, your browser remembers that choice; it is not sent to us.
      </p>

      <h2>11. Changes and contact</h2>
      <p>
        We may update this policy and will show the date of the latest version above. For questions, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or see our <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
