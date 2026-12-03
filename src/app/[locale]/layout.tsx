import type { Metadata, Viewport } from "next";
import { Heebo, DM_Sans } from "next/font/google";
import { localeDirection, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { siteConfig } from "@/config/site";
import { seo } from "@/content/seo";
import { prePaintScript } from "@/lib/accessibility";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsappButton } from "@/components/floating/WhatsappButton";
import { AccessibilityPanel } from "@/components/floating/AccessibilityPanel";
import "@/styles/globals.css";

// Variable fonts, self-hosted by next/font, font-display: swap.
const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Site-wide defaults. Each page adds its own title, description, canonical,
// hreflang and Open Graph via pageMetadata() (src/lib/seo.ts).
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
    description: seo.home.description[locale],
    // Until the production domain is confirmed (NEXT_PUBLIC_SITE_URL), canonical and
    // hreflang URLs would point to a placeholder host, so nothing may be indexed.
    robots: siteConfig.isDomainPlaceholder ? { index: false, follow: false } : undefined,
  };
}

export const viewport: Viewport = {
  themeColor: "#F5F2EA",
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const otherLocale = locales.find((l) => l !== locale) ?? locale;

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      className={`${heebo.variable} ${dmSans.variable}`}
      // The pre-paint script adds the `js` class and saved accessibility attributes.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {dict.a11y.skipToContent}
        </a>
        <Header
          locale={locale}
          nav={dict.nav}
          language={dict.language}
          otherLanguageShort={getDictionary(otherLocale).language.short}
          homeLinkLabel={dict.a11y.homeLink}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        <WhatsappButton
          locale={locale}
          label={dict.whatsapp.buttonLabel}
          newTabLabel={dict.a11y.opensInNewTab}
        />
        <AccessibilityPanel labels={dict.accessibility} />
      </body>
    </html>
  );
}
