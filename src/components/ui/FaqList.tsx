import Link from "next/link";
import type { Faq } from "@/content/faqs";

export function FaqList({ faqs, openFirst = false }: { faqs: Faq[]; openFirst?: boolean }) {
  return (
    <div>
      {faqs.map((faq, i) => (
        <details key={faq.id} id={faq.id} className="faq-item" open={openFirst && i === 0}>
          <summary>{faq.question}</summary>
          <p className="mt-2 max-w-[900px] text-[15px] text-ink-2">
            {faq.answer}
            {faq.links?.map((link) => (
              <span key={link.href}>
                {" "}
                <Link href={link.href} className="inline-link whitespace-nowrap">
                  {link.label} &rarr;
                </Link>
              </span>
            ))}
          </p>
        </details>
      ))}
    </div>
  );
}
