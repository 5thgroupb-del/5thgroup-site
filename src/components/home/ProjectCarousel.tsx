"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { ProjectCard, type ProjectCardData } from "@/components/projects/ProjectCard";
import styles from "./ProjectCarousel.module.css";

type ProjectCarouselProps = {
  items: ProjectCardData[];
  count: number;
  locale: Locale;
  labels: { region: string; previous: string; next: string; pause: string; play: string; visitWebsite: string; newTab: string };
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

/** Scroll the track by one card (+ gap). 1 = forward in reading direction. */
function scrollByCard(track: HTMLElement, direction: 1 | -1) {
  const card = track.querySelector("li");
  if (!card) return;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const rtl = getComputedStyle(track).direction === "rtl" ? -1 : 1;
  track.scrollBy({
    left: direction * rtl * (card.getBoundingClientRect().width + gap),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

/* ----------------------------------------------------------------------------
 * Autoplay: one card forward every AUTOPLAY_INTERVAL (smooth scroll, snaps to
 * the next card); at the end it scrolls back to the first card.
 * Stops while a mouse is over the carousel or a keyboard user has focus inside
 * it. After any interaction (drag, touch, wheel, buttons, keys) the next move
 * comes INTERACTION_PAUSE later.
 * The pause/play button stops it until play is pressed again (hover and
 * interactions never undo that). Off when reduced motion is requested (system
 * setting or the site's accessibility menu, even after play) and while the tab
 * is hidden.
 * ------------------------------------------------------------------------- */
const AUTOPLAY_INTERVAL = 4000;
const INTERACTION_PAUSE = 4000;

/**
 * Horizontal project carousel: native scrolling with scroll-snap (touch,
 * trackpad, keyboard via focus), mouse drag, previous/next buttons and a
 * gentle autoplay (see above).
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
    .filter((item): item is ProjectCardData => Boolean(item));

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  const [manualPause, setManualPause] = useState(false);
  // Set by the autoplay effect; lets the pause/play button reach its timer.
  const autoplayRef = useRef<{ setManualPause: (paused: boolean) => void } | null>(null);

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

  // Autoplay (see the note above AUTOPLAY_INTERVAL).
  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    let timer: number | undefined;
    let hovering = false; // mouse over the carousel
    let keyboardFocus = false; // focus-visible element inside
    let holding = false; // pointer pressed (drag, touch, button press)
    let manual = false; // paused with the pause/play button

    const stop = () => window.clearTimeout(timer);
    const start = (delay = AUTOPLAY_INTERVAL) => {
      stop();
      if (manual || hovering || keyboardFocus || holding) return;
      timer = window.setTimeout(tick, delay);
    };
    const tick = () => {
      if (!document.hidden && !prefersReducedMotion()) {
        const atEnd = Math.abs(track.scrollLeft) >= track.scrollWidth - track.clientWidth - 2;
        if (atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
        else scrollByCard(track, 1);
      }
      start();
    };
    const interacted = () => start(INTERACTION_PAUSE);
    autoplayRef.current = {
      setManualPause: (paused) => {
        manual = paused;
        if (paused) stop();
        else start(AUTOPLAY_INTERVAL);
      },
    };

    const onEnter = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return; // touch has no hover
      hovering = true;
      stop();
    };
    const onLeave = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovering = false;
      start();
    };
    const onDown = () => {
      holding = true;
      stop();
    };
    const onRelease = () => {
      if (!holding) return;
      holding = false;
      interacted();
    };
    const onFocusIn = (event: FocusEvent) => {
      keyboardFocus = event.target instanceof Element && event.target.matches(":focus-visible");
      if (keyboardFocus) stop();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (root.contains(event.relatedTarget as Node | null)) return;
      keyboardFocus = false;
      start();
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onRelease);
    window.addEventListener("pointercancel", onRelease); // fires when a touch turns into a native scroll
    track.addEventListener("wheel", interacted, { passive: true });
    root.addEventListener("keydown", interacted);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);
    start();

    return () => {
      stop();
      autoplayRef.current = null;
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      track.removeEventListener("wheel", interacted);
      root.removeEventListener("keydown", interacted);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, []);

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
    <div ref={rootRef} className={styles.carousel}>
      <div className={styles.controls}>
        <button
          type="button"
          className={`${styles.control} ${styles.playback}`}
          onClick={() => {
            const next = !manualPause;
            setManualPause(next);
            autoplayRef.current?.setManualPause(next);
          }}
          aria-label={manualPause ? labels.play : labels.pause}
        >
          {manualPause ? (
            <Play size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className={styles.control}
          onClick={() => trackRef.current && scrollByCard(trackRef.current, -1)}
          disabled={edges.atStart}
          aria-label={labels.previous}
        >
          <ArrowLeft className="flip-rtl" size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.control}
          onClick={() => trackRef.current && scrollByCard(trackRef.current, 1)}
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
            <ProjectCard
              project={project}
              locale={locale}
              viewLabel={labels.visitWebsite}
              newTabLabel={labels.newTab}
              ratio="3 / 2"
              sizes="(max-width: 767px) 82vw, (max-width: 1199px) 42vw, 380px"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
