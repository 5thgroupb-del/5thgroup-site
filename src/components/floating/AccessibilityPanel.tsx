"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Accessibility, Minus, Plus, RotateCcw, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  DEFAULT_A11Y,
  TEXT_STEPS,
  applySettings,
  readSettings,
  saveSettings,
  textScalePercent,
  type A11ySettings,
  type A11yToggle,
} from "@/lib/accessibility";
import styles from "./Floating.module.css";

type Labels = Dictionary["accessibility"];

/** Floating accessibility button + settings panel (non-modal dialog). */
export function AccessibilityPanel({ labels }: { labels: Labels }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Close on Escape (focus returns to the button) or on a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className={styles.a11yWrapper}>
      {open ? (
        <SettingsPanel
          id={panelId}
          labels={labels}
          onClose={() => {
            setOpen(false);
            buttonRef.current?.focus();
          }}
        />
      ) : null}
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.fab} ${styles.a11yButton}`}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? labels.close : labels.open}
        title={labels.title}
        onClick={() => setOpen((value) => !value)}
      >
        <Accessibility size={26} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}

/** Mounted only while open, so it reads the saved settings on the client. */
function SettingsPanel({ id, labels, onClose }: { id: string; labels: Labels; onClose: () => void }) {
  const [settings, setSettings] = useState<A11ySettings>(readSettings);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleId = `${id}-title`;

  useEffect(() => titleRef.current?.focus(), []);

  const update = (next: A11ySettings) => {
    setSettings(next);
    applySettings(next);
    saveSettings(next);
  };

  const stepIndex = TEXT_STEPS.indexOf(settings.text);
  const changeText = (delta: number) => {
    const next = TEXT_STEPS[stepIndex + delta];
    if (next !== undefined) update({ ...settings, text: next });
  };

  const toggles: [A11yToggle, string][] = [
    ["contrast", labels.contrast],
    ["links", labels.underlineLinks],
    ["font", labels.readableFont],
    ["motion", labels.stopAnimations],
  ];

  return (
    <div id={id} role="dialog" aria-labelledby={titleId} className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2 id={titleId} ref={titleRef} tabIndex={-1} className={styles.panelTitle}>
          {labels.title}
        </h2>
        <button type="button" className={styles.iconButton} onClick={onClose} aria-label={labels.close}>
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <p className={styles.panelIntro}>{labels.intro}</p>

      {/* Text size */}
      <div className={styles.row} role="group" aria-labelledby={`${id}-text`}>
        <span id={`${id}-text`}>{labels.textSize}</span>
        <div className={styles.stepper}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => changeText(-1)}
            disabled={stepIndex === 0}
            aria-label={labels.decrease}
          >
            <Minus size={18} aria-hidden="true" />
          </button>
          <output aria-live="polite" className={styles.stepValue} dir="ltr">
            {textScalePercent(settings.text)}%
          </output>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => changeText(1)}
            disabled={stepIndex === TEXT_STEPS.length - 1}
            aria-label={labels.increase}
          >
            <Plus size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* On/off options */}
      <ul role="list" className={styles.toggles}>
        {toggles.map(([key, label]) => (
          <li key={key}>
            <button
              type="button"
              role="switch"
              aria-checked={settings[key]}
              className={styles.toggleRow}
              onClick={() => update({ ...settings, [key]: !settings[key] })}
            >
              <span>{label}</span>
              <span className={styles.switch} aria-hidden="true">
                <span className={styles.switchThumb} />
              </span>
              <span className="sr-only">{settings[key] ? labels.on : labels.off}</span>
            </button>
          </li>
        ))}
      </ul>

      <button type="button" className={styles.reset} onClick={() => update(DEFAULT_A11Y)}>
        <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
        {labels.reset}
      </button>
    </div>
  );
}
