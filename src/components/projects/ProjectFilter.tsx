"use client";

import { useRef, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import type { ProjectCategory } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { ProjectCard, type ProjectCardData } from "./ProjectCard";
import styles from "./ProjectFilter.module.css";

type ProjectFilterProps = {
  items: ProjectCardData[];
  categories: { id: ProjectCategory; label: string }[];
  locale: Locale;
  contactHref: string;
  labels: {
    filter: string;
    all: string;
    countOne: string;
    countMany: string;
    list: string;
    visitWebsite: string;
    newTab: string;
    emptyTitle: string;
    emptyText: string;
    emptyShowAll: string;
    emptyContact: string;
  };
};

/* ----------------------------------------------------------------------------
 * The selected category lives in the URL (?type=store), so it survives a
 * reload and a filtered list can be shared. Only categories that have projects
 * are passed in (see the Projects page). The server always
 * renders "All"; the client applies the URL value right after hydration.
 * ------------------------------------------------------------------------- */
const PARAM = "type";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

const readParam = () => new URLSearchParams(window.location.search).get(PARAM);

function writeParam(value: ProjectCategory | null) {
  const url = new URL(window.location.href);
  if (value) url.searchParams.set(PARAM, value);
  else url.searchParams.delete(PARAM);
  window.history.replaceState(null, "", url);
  listeners.forEach((listener) => listener());
}

/** Projects page: product-type filter, project grid and empty state. */
export function ProjectFilter({ items, categories, locale, contactHref, labels }: ProjectFilterProps) {
  const param = useSyncExternalStore(subscribe, readParam, () => null);
  // Unknown values (e.g. a mistyped link) fall back to "All".
  const active = categories.some((category) => category.id === param) ? (param as ProjectCategory) : null;
  const visible = active ? items.filter((item) => item.category === active) : items;
  const allButton = useRef<HTMLButtonElement>(null);

  const count = visible.length === 1 ? labels.countOne : labels.countMany.replace("{count}", String(visible.length));
  const options: { id: ProjectCategory | null; label: string }[] = [{ id: null, label: labels.all }, ...categories];

  return (
    <>
      <div className={styles.toolbar}>
        <div role="group" aria-label={labels.filter} className={styles.filters}>
          {options.map((option) => (
            <button
              key={option.id ?? "all"}
              ref={option.id === null ? allButton : undefined}
              type="button"
              className={styles.filter}
              aria-pressed={active === option.id}
              onClick={() => writeParam(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite">
          {count}
        </p>
      </div>

      {visible.length > 0 ? (
        <ul role="list" aria-label={labels.list} className={styles.grid}>
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                locale={locale}
                viewLabel={labels.visitWebsite}
                newTabLabel={labels.newTab}
                headingLevel={2}
                ratio="3 / 2"
                sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 384px"
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <h2 className="t-h3">{labels.emptyTitle}</h2>
          <p>{labels.emptyText}</p>
          <div className={styles.emptyActions}>
            <Button
              onClick={() => {
                writeParam(null);
                allButton.current?.focus();
              }}
              fullWidthOnMobile
            >
              {labels.emptyShowAll}
            </Button>
            <Button href={contactHref} variant="secondary" fullWidthOnMobile>
              {labels.emptyContact}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
