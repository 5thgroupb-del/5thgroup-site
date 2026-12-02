"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href, mainNav, routes, type NavItem } from "@/config/navigation";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import styles from "./Header.module.css";

type HeaderProps = {
  locale: Locale;
  nav: Dictionary["nav"];
  language: Dictionary["language"];
  otherLanguageShort: string;
  homeLinkLabel: string;
};

/* ---- Scroll state without effects: subscribe to window scroll ---------- */
function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const getScrolled = () => window.scrollY > 8;
const getServerScrolled = () => false;

const DESKTOP_QUERY = "(min-width: 1200px)";
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header({ locale, nav, language, otherLanguageShort, homeLinkLabel }: HeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const isActive = (item: NavItem) => {
    if (item.hash) return false; // section anchors are not "pages"
    const target = href(locale, item.path);
    return item.path === routes.home ? pathname === target : pathname.startsWith(target);
  };

  // While the mobile menu is open: lock page scroll, trap focus, close on Escape
  // or when the viewport grows to desktop width.
  useEffect(() => {
    if (!menuOpen) return;
    const header = headerRef.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    header?.querySelector("[data-menu-panel]")?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const close = (returnFocus: boolean) => {
      setMenuOpen(false);
      if (returnFocus) toggleRef.current?.focus();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") return close(true);
      if (event.key !== "Tab" || !header) return;
      const items = Array.from(header.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = () => desktop.matches && close(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen]);

  // Any link click inside the mobile panel closes it (covers same-page #anchors).
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest("a")) setMenuOpen(false);
  };

  const renderLinks = (className: string) =>
    mainNav.map((item) => {
      const active = isActive(item);
      return (
        <li key={item.key}>
          <Link
            href={href(locale, item.path, item.hash)}
            className={className}
            aria-current={active ? "page" : undefined}
          >
            {nav[item.key]}
          </Link>
        </li>
      );
    });

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-scrolled={scrolled || menuOpen ? "true" : undefined}
      data-menu-open={menuOpen ? "true" : undefined}
    >
      <div className={styles.inner}>
        <div className={styles.bar}>
          <Logo href={href(locale)} label={homeLinkLabel} className={styles.logo} />

          <nav aria-label={nav.label} className={styles.desktopNav}>
            <ul role="list" className={styles.desktopList}>
              {renderLinks(styles.desktopLink)}
            </ul>
          </nav>

          <div className={styles.actions}>
            <LanguageSwitcher locale={locale} labels={language} otherShort={otherLanguageShort} />
            <Button href={href(locale, routes.contact)} className={styles.cta}>
              {nav.cta}
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className={styles.toggle}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={24} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        id={menuId}
        className={styles.panel}
        hidden={!menuOpen}
        data-menu-panel
        onClick={closeOnLinkClick}
      >
        <nav aria-label={nav.label}>
          <ul role="list" className={styles.mobileList}>
            {renderLinks(styles.mobileLink)}
          </ul>
        </nav>
        <Button href={href(locale, routes.contact)} arrow fullWidthOnMobile className={styles.panelCta}>
          {nav.cta}
        </Button>
      </div>
    </header>
  );
}
