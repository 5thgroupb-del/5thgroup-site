import type { ReactNode } from "react";
import { Container } from "./Container";
import styles from "./Section.module.css";

type SectionTone = "ivory" | "sand" | "white" | "forest";

type SectionProps = {
  children: ReactNode;
  /** Used as the in-page anchor (e.g. "services", "about"). */
  id?: string;
  tone?: SectionTone;
  /** Reduce or remove vertical padding where sections need to sit closer. */
  spacing?: "default" | "compact" | "none";
  container?: "content" | "wide" | false;
  /** id of the heading that labels this section (for screen readers). */
  labelledBy?: string;
  className?: string;
};

/**
 * Vertical page section with consistent spacing and background tone.
 * `forest` sets `data-surface="dark"` so focus rings and text adapt.
 */
export function Section({
  children,
  id,
  tone = "ivory",
  spacing = "default",
  container = "content",
  labelledBy,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-surface={tone === "forest" ? "dark" : undefined}
      className={[styles.section, styles[tone], styles[`space-${spacing}`], className]
        .filter(Boolean)
        .join(" ")}
    >
      {container ? <Container size={container}>{children}</Container> : children}
    </section>
  );
}
