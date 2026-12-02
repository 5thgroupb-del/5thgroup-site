import type { Locale } from "@/i18n/config";
import { whatsappUrl } from "@/config/whatsapp";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import styles from "./Floating.module.css";

type Props = {
  locale: Locale;
  label: string;
  newTabLabel: string;
};

/** Floating WhatsApp link, present on every page. Uses the general inquiry message. */
export function WhatsappButton({ locale, label, newTabLabel }: Props) {
  return (
    <a
      href={whatsappUrl(locale, "general")}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.fab} ${styles.whatsapp}`}
      aria-label={`${label} ${newTabLabel}`}
      title={label}
    >
      <WhatsappIcon size={26} />
    </a>
  );
}
