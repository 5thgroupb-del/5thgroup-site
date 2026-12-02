import type { LucideIcon } from "lucide-react";
import styles from "./IconBadge.module.css";

type IconBadgeProps = {
  icon: LucideIcon;
  /** `outline` = hairline circle (light surfaces); `soft` = sage tint; `onDark` = for forest/sage cards. */
  tone?: "outline" | "soft" | "onDark";
  size?: "sm" | "md";
};

/** Line icon in a quiet circular frame. Always decorative (aria-hidden). */
export function IconBadge({ icon: Icon, tone = "outline", size = "md" }: IconBadgeProps) {
  return (
    <span className={[styles.badge, styles[tone], styles[size]].join(" ")} aria-hidden="true">
      <Icon strokeWidth={1.5} />
    </span>
  );
}
