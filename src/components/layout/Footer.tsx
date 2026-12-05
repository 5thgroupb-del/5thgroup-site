import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { business } from "@/config/business";
import { footerNav, homeSections, href, routes } from "@/config/navigation";
import { whatsappUrl } from "@/config/whatsapp";
import { services } from "@/content/services";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon } from "@/components/ui/FacebookIcon";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { Container } from "./Container";
import styles from "./Footer.module.css";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

/** Year of the current render, cached (Cache Components forbids raw `new Date()` in prerender). */
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

const socialLabels = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn" } as const;

/** Networks shown as a logo (the name stays as screen-reader text); the rest show their name. */
const socialIcons: Partial<Record<keyof typeof socialLabels, typeof FacebookIcon>> = {
  facebook: FacebookIcon,
};

export async function Footer({ locale, dict }: FooterProps) {
  const t = dict.footer;
  const year = await getYear();
  const socials = (Object.entries(business.social) as [keyof typeof socialLabels, string][]).filter(
    ([, url]) => url,
  );

  return (
    <footer className={styles.footer} data-surface="dark">
      <Container>
        <div className={styles.grid}>
          {/* 1 — Brand */}
          <div className={styles.brand}>
            <Logo href={href(locale)} label={dict.a11y.homeLink} onDark />
            <p className={styles.description}>{t.description}</p>
          </div>

          {/* 2 — Navigation */}
          <nav aria-labelledby="footer-nav-title" className={styles.column}>
            <h2 id="footer-nav-title" className={styles.title}>
              {t.navTitle}
            </h2>
            <ul role="list" className={styles.list}>
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link href={href(locale, item.path, item.hash)} className={styles.link}>
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3 — Services */}
          <div className={styles.column}>
            <h2 className={styles.title}>{t.servicesTitle}</h2>
            <ul role="list" className={styles.list}>
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={href(locale, routes.home, homeSections.services)} className={styles.link}>
                    {service.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4 — Contact (values from src/config/business.ts — placeholders) */}
          <div className={styles.column}>
            <h2 className={styles.title}>{t.contactTitle}</h2>
            <ul role="list" className={styles.list}>
              <li>
                <a href={`tel:${business.phoneE164}`} className={styles.contactLink}>
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">{t.phone}: </span>
                  <span dir="ltr">{business.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className={styles.contactLink}>
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">{t.email}: </span>
                  <span dir="ltr">{business.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(locale, "general")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <WhatsappIcon size={16} />
                  <span>
                    {t.whatsapp} <span className="sr-only">{dict.a11y.opensInNewTab}</span>
                  </span>
                </a>
              </li>
              {business.address ? (
                <li className={styles.contactLink}>
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">{t.address}: </span>
                  <span>{business.address[locale]}</span>
                </li>
              ) : null}
            </ul>

            {socials.length > 0 ? (
              <ul role="list" className={styles.socials} aria-label={t.social}>
                {socials.map(([key, url]) => {
                  const Icon = socialIcons[key];
                  return (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={Icon ? styles.socialIcon : styles.link}
                      >
                        {Icon ? <Icon size={22} /> : null}
                        <span className={Icon ? "sr-only" : undefined}>{socialLabels[key]}</span>{" "}
                        <span className="sr-only">{dict.a11y.opensInNewTab}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {business.name}. {t.rights}
          </p>
          <nav aria-label={t.legalNav}>
            <ul role="list" className={styles.legal}>
              <li>
                <Link href={href(locale, routes.terms)} className={styles.link}>
                  {t.terms}
                </Link>
              </li>
              <li>
                <Link href={href(locale, routes.privacy)} className={styles.link}>
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link href={href(locale, routes.accessibility)} className={styles.link}>
                  {t.accessibility}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
