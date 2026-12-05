import type { ElementType, ReactNode } from "react";
import styles from "./Card.module.css";

export type CardTone = "white" | "ivory" | "sand" | "sage" | "forest";

type CardProps = {
  children: ReactNode;
  /**
   * Surface shade. Alternating layouts (cards 1 & 3 / 2 & 4) pass two tones,
   * e.g. "white" / "sand", or "sage" / "forest" on photo backgrounds.
   */
  tone?: CardTone;
  /** Thin Light Stone border (default on light tones). */
  bordered?: boolean;
  /** Subtle hover: border darkens and the shadow deepens slightly (no lift). Use when the card is a link. */
  interactive?: boolean;
  /** Pointer-only hover for static (non-link) cards: faint sage border + slightly deeper shadow. */
  quietHover?: boolean;
  padding?: "none" | "md" | "lg";
  as?: ElementType;
  className?: string;
};

/** Base card surface: 8px radius, hairline border, soft card shadow. */
export function Card({
  children,
  tone = "white",
  bordered = tone !== "forest" && tone !== "sage",
  interactive = false,
  quietHover = false,
  padding = "md",
  as: Tag = "div",
  className,
}: CardProps) {
  return (
    <Tag
      data-surface={tone === "forest" ? "dark" : undefined}
      className={[
        styles.card,
        styles[tone],
        bordered && styles.bordered,
        interactive && styles.interactive,
        quietHover && !interactive && styles.quietHover,
        styles[`pad-${padding}`],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
