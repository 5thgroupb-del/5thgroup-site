import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  /** Used for aria-labelledby on the parent <Section>. */
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  align?: "start" | "center";
  /** Heading level — keep the page hierarchy logical (one h1 per page). */
  level?: 1 | 2;
  className?: string;
};

/** Consistent section header: eyebrow label, heading, optional intro paragraph. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "start",
  level = 2,
  className,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <header className={[styles.header, styles[align], className].filter(Boolean).join(" ")}>
      {eyebrow ? <p className="t-eyebrow">{eyebrow}</p> : null}
      <Heading id={id} className={level === 1 ? "t-display" : "t-h2"}>
        {title}
      </Heading>
      {intro ? <p className="t-lead">{intro}</p> : null}
    </header>
  );
}
