import type { Metadata, Viewport } from "next";
import { Heebo, DM_Sans } from "next/font/google";
import { localeDirection, locales } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { siteConfig } from "@/config/site";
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

// Page-level titles/descriptions per language are added in Phase 7 (SEO).
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
};

export const viewport: Viewport = {
  themeColor: "#F5F2EA",
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      className={`${heebo.variable} ${dmSans.variable}`}
      // The inline script below adds the `js` class before hydration.
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available so scroll-reveal styles only apply when they can resolve. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
