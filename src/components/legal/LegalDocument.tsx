import Link from "next/link";
import type { ReactNode } from "react";
import { Info } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { business } from "@/config/business";
import { href, routes } from "@/config/navigation";
import { legalContent, type LegalDocument as LegalDoc } from "@/content/legal";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import styles from "./LegalDocument.module.css";

/**
 * Shared layout for the Terms of Use, Privacy Policy and Accessibility
 * Statement pages. Text comes from src/content/legal.ts.
 */

// Tokens ({email}, {privacy}, …) and "[To be completed: …]" placeholders.
const TOKEN = /(\{[a-z]+\}|\[(?:להשלמה|To be completed)[^\]]*\])/;
const PAGE_LINKS = { terms: routes.terms, privacy: routes.privacy, accessibility: routes.accessibility, contact: routes.contact } as const;

function renderText(text: string, locale: Locale): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith("[")) return <mark key={i} className={styles.placeholder}>{part}</mark>;
    switch (part) {
      case "{business}":
        return business.name;
      case "{email}":
        return <a key={i} href={`mailto:${business.email}`} dir="ltr">{business.email}</a>;
      case "{phone}":
        return <a key={i} href={`tel:${business.phoneE164}`} dir="ltr">{business.phoneDisplay}</a>;
    }
    const page = part.slice(1, -1) as keyof typeof PAGE_LINKS;
    if (part.startsWith("{") && page in PAGE_LINKS) {
      return <Link key={i} href={href(locale, PAGE_LINKS[page])}>{legalContent.linkText[page][locale]}</Link>;
    }
    return part;
  });
}

/** Paragraphs, with consecutive "• " lines grouped into one list. */
function renderBody(lines: string[], locale: Locale) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`l${blocks.length}`} className={styles.list}>
        {list.map((item, i) => <li key={i}>{renderText(item, locale)}</li>)}
      </ul>,
    );
    list = [];
  };
  for (const line of lines) {
    if (line.startsWith("• ")) list.push(line.slice(2));
    else {
      flush();
      blocks.push(<p key={`p${blocks.length}`}>{renderText(line, locale)}</p>);
    }
  }
  flush();
  return blocks;
}

export function LegalDocument({ doc, locale }: { doc: LegalDoc; locale: Locale }) {
  const t = legalContent;
  return (
    <Section spacing="default">
      <article className={styles.article}>
        <SectionHeading
          level={1}
          eyebrow={t.eyebrow[locale]}
          title={doc.title[locale]}
          intro={renderText(doc.intro[locale], locale)}
        />
        <p className={styles.updated}>
          {t.lastUpdatedLabel[locale]} {renderText(t.lastUpdated[locale], locale)}
        </p>
        {t.draft ? (
          <p className={styles.notice} role="note">
            <Info size={18} strokeWidth={1.75} aria-hidden="true" />
            {t.draftNotice[locale]}
          </p>
        ) : null}

        {doc.sections.map((section, i) => (
          <section key={i} className={styles.section} aria-labelledby={`legal-${i}`}>
            <h2 id={`legal-${i}`} className="t-h3">
              {section.heading[locale]}
            </h2>
            {renderBody(section.body[locale], locale)}
          </section>
        ))}
      </article>
    </Section>
  );
}
