import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  /** Use on Forest Green / photo backgrounds (inverts colors). */
  onDark?: boolean;
  /** Trailing arrow that follows reading direction (flips in RTL). */
  arrow?: boolean;
  /** Optional leading icon (e.g. a lucide icon element). */
  icon?: ReactNode;
  /** Stretch to full width on mobile (≤767px). */
  fullWidthOnMobile?: boolean;
  className?: string;
};

type LinkButtonProps = CommonProps & {
  href: string;
  /** Opens external links in a new tab with safe rel attributes. */
  external?: boolean;
  ariaLabel?: string;
};

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
    /** Shows a busy state and disables the button. */
    loading?: boolean;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const isInternal = (href: string) => href.startsWith("/") || href.startsWith("#");

/**
 * The site's single button component.
 * - `href` starting with "/" or "#" → Next.js <Link>
 * - any other `href` (tel:, mailto:, https://wa.me/…) → <a>
 * - no `href` → <button>
 */
export function Button({
  children,
  variant = "primary",
  onDark = false,
  arrow = false,
  icon,
  fullWidthOnMobile = false,
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    onDark && styles.onDark,
    fullWidthOnMobile && styles.fullWidthOnMobile,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon ? <span className={styles.icon} aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {arrow ? (
        <ArrowRight className={`${styles.arrow} flip-rtl`} size={18} strokeWidth={1.75} aria-hidden="true" />
      ) : null}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, external, ariaLabel } = rest as Omit<LinkButtonProps, keyof CommonProps>;
    if (isInternal(href) && !external) {
      return (
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {content}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  const {
    loading = false,
    disabled,
    type = "button",
    href: _href, // eslint-disable-line @typescript-eslint/no-unused-vars -- always undefined here
    ...buttonProps
  } = rest as Omit<NativeButtonProps, keyof CommonProps>;

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
    >
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      {content}
    </button>
  );
}
