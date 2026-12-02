import type { ElementType, ReactNode } from "react";
import styles from "./Container.module.css";

type ContainerProps = {
  children: ReactNode;
  /** `content` = 1200px main width (default); `wide` = 1440px overall max. */
  size?: "content" | "wide";
  as?: ElementType;
  className?: string;
};

/** Horizontal page constraint with responsive gutters (20 / 32 / 64px). */
export function Container({ children, size = "content", as: Tag = "div", className }: ContainerProps) {
  return (
    <Tag className={[styles.container, styles[size], className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
