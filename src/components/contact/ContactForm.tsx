"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT_MAX, CONTACT_REASONS, readContactValues, validateContact, type ContactField } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import styles from "./ContactForm.module.css";

/**
 * Shared contact form (homepage Contact section and the Contact page).
 *
 * Delivery: POST /api/contact (src/app/api/contact/route.ts → Formspree).
 * Validation rules are shared with the server route (src/lib/contact.ts).
 * SUCCESS IS SHOWN ONLY when the server answers 2xx with `{ ok: true }`.
 * Anything else — network error, missing route, 4xx/5xx, unexpected body —
 * shows the failure state and keeps everything the visitor typed.
 */

type Field = ContactField;
type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<Field, string>>;
type Labels = Dictionary["contactForm"];

const FIELD_ORDER: Field[] = ["name", "phone", "email", "message"];

/**
 * False in the server HTML and during hydration, true once React handles the
 * form. Until then the submit button is disabled: the form has no action, so a
 * native submission (click or Enter) would reload the page and lose the input.
 */
const subscribeNever = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );

function validate(data: FormData, t: Labels): Errors {
  const keys = validateContact(readContactValues((key) => data.get(key)));
  return Object.fromEntries(Object.entries(keys).map(([field, key]) => [field, t.errors[key]]));
}

export function ContactForm({ locale, labels: t }: { locale: Locale; labels: Labels }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const statusRef = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  // Set synchronously, so clicks arriving before React re-renders cannot send twice.
  const sendingRef = useRef(false);

  const fieldId = (field: string) => `${id}-${field}`;
  const errorId = (field: Field) => `${id}-${field}-error`;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current) return; // no duplicate submissions

    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data, t);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`#${CSS.escape(fieldId(firstInvalid))}`)?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("submitting");
    let delivered = false;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), locale }),
      });
      const body = (await response.json().catch(() => null)) as { ok?: unknown } | null;
      delivered = response.ok && body?.ok === true;
    } catch {
      delivered = false;
    }
    sendingRef.current = false;

    if (delivered) {
      form.reset(); // only after a confirmed delivery
      setStatus("success");
    } else {
      setStatus("error"); // the visitor's input stays in the form
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  // Clear a field's error as soon as the visitor edits it.
  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const name = (event.target as HTMLInputElement).name as Field;
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest); // eslint-disable-line @typescript-eslint/no-unused-vars
    if (status === "success" || status === "error") setStatus("idle");
  };

  const onReset = () => {
    setErrors({});
    setStatus("idle");
  };

  const hasErrors = Object.keys(errors).length > 0;
  const submitting = status === "submitting";

  const fieldProps = (field: Field) => ({
    id: fieldId(field),
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorId(field) : undefined,
    className: styles.control,
  });

  const label = (field: string, text: string, required: boolean): ReactNode => (
    <label htmlFor={fieldId(field)} className={styles.label}>
      {text}
      {required ? (
        <span className={styles.required} aria-hidden="true">
          {" *"}
        </span>
      ) : (
        <span className={styles.optional}> ({t.optional})</span>
      )}
    </label>
  );

  const error = (field: Field) =>
    errors[field] ? (
      <p id={errorId(field)} className={styles.error}>
        <AlertCircle size={16} strokeWidth={1.75} aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={onSubmit}
      onInput={onInput}
      onReset={onReset}
      aria-busy={submitting || undefined}
    >
      <p className={styles.note}>{t.requiredNote}</p>

      <div className={styles.row}>
        <div className={styles.field}>
          {label("name", t.name, true)}
          <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={CONTACT_MAX.name} required />
          {error("name")}
        </div>
        <div className={styles.field}>
          {label("phone", t.phone, true)}
          <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={CONTACT_MAX.phone} required />
          {error("phone")}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          {label("email", t.email, false)}
          <input {...fieldProps("email")} type="email" autoComplete="email" dir="ltr" maxLength={CONTACT_MAX.email} />
          {error("email")}
        </div>
        <div className={styles.field}>
          {label("reason", t.reason, false)}
          <select id={fieldId("reason")} name="reason" className={`${styles.control} ${styles.select}`} defaultValue="">
            <option value="">{t.reasonPlaceholder}</option>
            {CONTACT_REASONS.map((reason) => (
              <option key={reason} value={reason}>
                {t.reasons[reason]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        {label("message", t.message, true)}
        <textarea {...fieldProps("message")} rows={5} maxLength={CONTACT_MAX.message} required />
        {error("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={fieldId("website")}>{t.honeypot}</label>
        <input id={fieldId("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Status messages — focused when they appear so they are announced. */}
      <div ref={statusRef} tabIndex={-1} className={styles.statusArea}>
        {hasErrors && status === "idle" ? (
          <p className={`${styles.status} ${styles.statusError}`} role="alert">
            <AlertCircle size={20} strokeWidth={1.75} aria-hidden="true" />
            <span>{t.errors.summary}</span>
          </p>
        ) : null}
        {status === "success" ? (
          <div className={`${styles.status} ${styles.statusSuccess}`} role="status">
            <CheckCircle2 size={20} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className={styles.statusTitle}>{t.success.title}</p>
              <p>{t.success.text}</p>
            </div>
          </div>
        ) : null}
        {status === "error" ? (
          <div className={`${styles.status} ${styles.statusError}`} role="alert">
            <AlertCircle size={20} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className={styles.statusTitle}>{t.failure.title}</p>
              <p>{t.failure.text}</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className={styles.actions}>
        <Button type="submit" loading={submitting} disabled={!hydrated} fullWidthOnMobile>
          {submitting ? t.submitting : t.submit}
        </Button>
        <Button type="reset" variant="secondary" disabled={submitting} fullWidthOnMobile>
          {t.reset}
        </Button>
      </div>
    </form>
  );
}
