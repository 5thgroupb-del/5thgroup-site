"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { SiteImageAsset } from "@/config/images";
import { SiteImage } from "@/components/ui/SiteImage";
import styles from "./ProjectCarousel.module.css";

export type CarouselProject = {
  slug: string;
  href: string;
  name: string;
  /** Product type label, e.g. "Landing page". */
  type: string;
  summary: string;
  image: SiteImageAsset | undefined;
};

type ProjectCarouselProps = {
  items: CarouselProject[];
  count: number;
  locale: Locale;
  labels: { region: string; previous: string; next: string; viewProject: string };
};

/* ----------------------------------------------------------------------------
 * Random selection — once per browser session.
 * The chosen order is stored in sessionStorage, so it stays the same while the
 * visitor browses (and when they come back to the homepage), and changes in a
 * new session. The server always renders the first `count` projects in data
 * order; the client swaps in the session's selection right after hydration.
 * ------------------------------------------------------------------------- */
const STORAGE_KEY = "5thgroup-home-projects";
let cachedOrder: { key: string; slugs: string[] } | null = null;

function shuffle<T>(list: T[]): T[] {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getSessionOrder(allSlugs: string[], count: number): string[] {
  const key = `${count}:${allSlugs.join("|")}`;
  if (cachedOrder?.key === key) return cachedOrder.slugs;

  const size = Math.min(count, allSlugs.length);
  let slugs: string[] | null = null;
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as unknown;
    // Reuse the saved selection only if it still matches the current project list.
    if (
      Array.isArray(saved) &&
      saved.length === size &&
      new Set(saved).size === size &&
      saved.every((slug) => typeof slug === "string" && allSlugs.includes(slug))
    ) {
      slugs = saved;
    }
  } catch {
    // Storage unavailable (privacy mode) — fall through to a fresh selection.
  }

  if (!slugs) {
    slugs = shuffle(allSlugs).slice(0, size);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
    } catch {
      // Not persisted; the selection still holds for this page view.
    }
  }

  cachedOrder = { key, slugs };
  return slugs;
}

const subscribeNever = () => () => {};

/* ------------------------------------------------------------------------- */

function prefersReducedMotion() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.getAttribute("data-a11y-motion") === "reduce"
  );
}

/**
 * Horizontal project carousel: native scrolling with scroll-snap (touch,
 * trackpad, keyboard via focus), mouse drag, and previous/next buttons.
 * No autoplay.
 */
export function ProjectCarousel({ items, count, locale, labels }: ProjectCarouselProps) {
  const allSlugs = useMemo(() => items.map((item) => item.slug), [items]);
  const serverOrder = useMemo(() => allSlugs.slice(0, count), [allSlugs, count]);
  const order = useSyncExternalStore(
    subscribeNever,
    () => getSessionOrder(allSlugs, count),
    () => serverOrder,
  );
  const visible = order
    .map((slug) => items.find((item) => item.slug === slug))
    .filter((item): item is CarouselProject => Boolean(item));

  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  // When the session's selection replaces the server order after hydration, the
  // browser re-snaps to the previously first card at its new position. Start over.
  useLayoutEffect(() => {
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [order]);

  // Track whether the list is scrolled to either end (disables the buttons).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const position = Math.abs(track.scrollLeft); // negative in RTL
      setEdges({ atStart: position <= 2, atEnd: position >= max - 2 });
    };
    const observer = new ResizeObserver(update); // also fires once on observe
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const rtl = getComputedStyle(track).direction === "rtl" ? -1 : 1;
    track.scrollBy({
      left: direction * rtl * (card.getBoundingClientRect().width + gap),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  /* ---- Mouse drag (touch and pens already scroll natively) -------------- */
  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    const track = trackRef.current;
    if (!track || event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: track.scrollLeft, moved: false };

    const onMove = (move: globalThis.PointerEvent) => {
      const state = drag.current;
      if (!state) return;
      const dx = move.clientX - state.x;
      if (!state.moved && Math.abs(dx) < 6) return;
      state.moved = true;
      track.setAttribute("data-dragging", "true");
      track.scrollLeft = state.left - dx;
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      track.removeAttribute("data-dragging");
      if (drag.current?.moved) {
        // A drag must not count as a click on the card under the pointer.
        const block = (click: MouseEvent) => {
          click.preventDefault();
          click.stopPropagation();
        };
        track.addEventListener("click", block, { capture: true, once: true });
        setTimeout(() => track.removeEventListener("click", block, { capture: true }), 0);
      }
      drag.current = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div className={styles.carousel}>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.control}
          onClick={() => scrollByCard(-1)}
          disabled={edges.atStart}
          aria-label={labels.previous}
        >
          <ArrowLeft className="flip-rtl" size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.control}
          onClick={() => scrollByCard(1)}
          disabled={edges.atEnd}
          aria-label={labels.next}
        >
          <ArrowRight className="flip-rtl" size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <ul
        ref={trackRef}
        role="list"
        aria-label={labels.region}
        className={styles.track}
        onPointerDown={onPointerDown}
        onDragStart={(event) => event.preventDefault()}
      >
        {visible.map((project) => (
          <li key={project.slug} className={styles.slide}>
            <Link href={project.href} className={`${styles.card} group-hover`}>
              <SiteImage
                image={project.image}
                locale={locale}
                ratio="4 / 5"
                sizes="(max-width: 767px) 82vw, (max-width: 1199px) 42vw, 380px"
                zoomOnHover
                className={styles.image}
              />
              <div className={styles.body}>
                <p className={styles.type}>{project.type}</p>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <span className={styles.more}>
                  {labels.viewProject}
                  <ArrowRight className={`${styles.moreArrow} flip-rtl`} size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
