import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/config/navigation";
import { Button } from "@/components/ui/Button";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

/**
 * TEMPORARY — placeholder body for routes whose content is built in a later phase
 * (projects → 4, packages → 5, contact → 6, terms/privacy → 7).
 * Delete this component once every page is implemented.
 */
export function ComingSoon({ locale, dict, title }: { locale: Locale; dict: Dictionary; title: string }) {
  return (
    <Section spacing="default">
      <SectionHeading level={1} eyebrow={dict.comingSoon.eyebrow} title={title} intro={dict.comingSoon.text} />
      <Button href={href(locale)} variant="secondary" arrow>
        {dict.comingSoon.back}
      </Button>
    </Section>
  );
}
