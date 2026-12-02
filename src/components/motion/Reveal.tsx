"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** "up" = fade + 14px rise (default); "fade" = opacity only. */
  variant?: "up" | "fade";
  /** Stagger delay in ms (e.g. index * 80 for card groups). */
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Subtle one-time scroll reveal using IntersectionObserver.
 * - Content is only hidden when JS runs (`html.js`), so it is never lost.
 * - prefers-reduced-motion disables the effect entirely (globals.css).
 * - Sets `data-visible` directly on the element: no React re-render needed.
 * Use sparingly: headings and card groups, not every element.
 */
export function Reveal({ children, variant = "up", delay = 0, as: Tag = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.setAttribute("data-visible", "true");
    if (!("IntersectionObserver" in window)) return show();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      data-reveal={variant}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
