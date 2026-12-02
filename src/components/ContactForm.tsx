import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { Icon } from "./Icon.tsx";
import { profile } from "../data/profile.ts";
import { useCopy } from "../hooks/useCopy.ts";

interface Values {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type Errors = Partial<Record<keyof Values, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "info"; text: string }
  | { kind: "error"; text: string };

/** Shown instead of the form after a finished attempt. "sent" = a form service accepted it; "ready" = nothing could be sent, the visitor keeps a copy. */
interface Done {
  mode: "sent" | "ready";
  name: string;
  subject: string;
  text: string;
}

const empty: Values = { name: "", email: "", subject: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length === 0) e.name = "Please enter your name.";
  if (v.email.trim().length === 0) e.email = "Please enter your email address.";
  else if (!emailPattern.test(v.email.trim())) {
    e.email = "That email address doesn't look right. Please check it.";
  }
  if (v.subject.trim().length === 0) {
    e.subject = "Please tell me what you would like to discuss.";
  }
  if (v.message.trim().length < 10) {
    e.message = "Please write a little more (at least 10 characters).";
  } else if (v.message.length > 2000) {
    e.message = "Please keep your message under 2000 characters.";
  }
  return e;
}

const fields: {
  key: keyof Values;
  label: string;
  placeholder: string;
  type: string;
  autoComplete?: string;
}[] = [
  {
    key: "name",
    label: "Name",
    placeholder: "Your name",
    type: "text",
    autoComplete: "name",
  },
  {
    key: "email",
    label: "Email",
    placeholder: "Your email address",
    type: "email",
    autoComplete: "email",
  },
  {
    key: "subject",
    label: "Subject",
    placeholder: "What would you like to discuss?",
    type: "text",
  },
];

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const busy = useRef(false); // blocks duplicate submits even before React re-renders
  const honeypot = useRef<HTMLInputElement>(null);
  const [done, setDone] = useState<Done | null>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const { state: copyState, copy } = useCopy();

  useEffect(() => {
    if (done) doneHeading.current?.focus();
  }, [done]);

  const set =
    (key: keyof Values) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy.current) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      const first = (Object.keys(found) as (keyof Values)[])[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    // Spam trap: real visitors never see or fill this field.
    if (honeypot.current?.value) {
      setValues(empty);
      return;
    }

    // 1) Real form service, if configured.
    if (profile.formEndpoint) {
      busy.current = true;
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ ...values, _subject: values.subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setDone({
          mode: "sent",
          name: values.name.trim(),
          subject: values.subject.trim(),
          text: "",
        });
        setValues(empty);
        setStatus({ kind: "idle" });
      } catch {
        // Entered information is kept so the visitor can retry.
        setStatus({
          kind: "error",
          text: profile.email
            ? `Sorry, the message could not be sent. Please try again, or email me directly at ${profile.email}.`
            : "Sorry, the message could not be sent. Please check your connection and try again.",
        });
      } finally {
        busy.current = false;
      }
      return;
    }

    // 2) No form service: open the visitor's own email app (nothing is claimed as sent).
    if (profile.email) {
      const body = `${values.message}\n\n${values.name} (${values.email})`;
      globalThis.location.href = `mailto:${profile.email}?subject=${
        encodeURIComponent(values.subject)
      }&body=${encodeURIComponent(body)}`;
      setStatus({
        kind: "info",
        text:
          "Your email app should open with the message ready. Press send there to deliver it.",
      });
      return;
    }

    // 3) Nothing configured: say so honestly and let the visitor keep their message.
    setDone({
      mode: "ready",
      name: values.name.trim(),
      subject: values.subject.trim(),
      text:
        `From: ${values.name.trim()} <${values.email.trim()}>\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`,
    });
    setStatus({ kind: "idle" });
  }

  function writeAnother() {
    setDone(null);
    setValues(empty);
    setErrors({});
    setStatus({ kind: "idle" });
  }

  const sending = status.kind === "sending";
  const cls = (k: keyof Values) => `ct-field${errors[k] ? " err" : ""}`;
  const msgLen = values.message.trim().length;

  return (
    <div className="ct-form-wrap">
      <div className="ct-halo" aria-hidden="true" />
      <div className="ct-back1" aria-hidden="true" />
      <div className="ct-back2" aria-hidden="true" />

      <div className="ct-main">
        <p className="ct-wm" aria-hidden="true">
          Hello
        </p>

        <div className="relative z-[1] px-6 pb-7 pt-8 sm:px-7">
          {done
            ? (
              <div className="flex flex-col items-start gap-[18px] pb-2 pt-6">
                <span className="ct-done-badge">
                  <Icon name="check" size={26} strokeWidth={2.2} />
                </span>
                <h3
                  ref={doneHeading}
                  tabIndex={-1}
                  className="font-display text-2xl font-extrabold tracking-tight outline-none"
                >
                  {done.mode === "sent"
                    ? `Thanks, ${done.name}.`
                    : `Your message is ready, ${done.name}.`}
                </h3>
                {done.mode === "sent"
                  ? (
                    <p className="text-[0.9375rem] leading-[1.7] text-muted">
                      Your message about &quot;{done.subject}&quot; has been
                      sent. I&apos;ll get back to you soon.
                    </p>
                  )
                  : (
                    <p className="text-[0.9375rem] leading-[1.7] text-muted">
                      Messaging isn&apos;t set up on this site yet, so nothing
                      was sent. Your message about &quot;{done.subject}&quot; is
                      ready below: copy it and send it through one of the
                      contact methods.
                    </p>
                  )}
                <div className="flex flex-wrap gap-3">
                  {done.mode === "ready" && (
                    <button
                      type="button"
                      className="ct-ghost"
                      onClick={() => copy(done.text)}
                    >
                      <Icon
                        name={copyState === "copied" ? "check" : "copy"}
                        size={16}
                      />
                      {copyState === "copied"
                        ? "Copied"
                        : copyState === "failed"
                        ? "Couldn't copy"
                        : "Copy message"}
                    </button>
                  )}
                  <button
                    type="button"
                    className="ct-ghost"
                    onClick={writeAnother}
                  >
                    Write another
                  </button>
                </div>
              </div>
            )
            : (
              <form
                onSubmit={onSubmit}
                noValidate
                aria-busy={sending}
                className="flex flex-col gap-[18px]"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[1.375rem] font-extrabold tracking-tight">
                    Send me a message
                  </h3>
                  <span className="text-[0.8125rem] text-accent">
                    All fields are required.
                  </span>
                </div>

                {fields.map((f) => (
                  <div key={f.key} className="flex flex-col gap-2">
                    <label
                      htmlFor={`cf-${f.key}`}
                      className="text-[0.8125rem] font-bold"
                    >
                      {f.label}
                    </label>
                    <input
                      id={`cf-${f.key}`}
                      name={f.key}
                      type={f.type}
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      value={values[f.key]}
                      onChange={set(f.key)}
                      disabled={sending}
                      required
                      aria-invalid={errors[f.key] ? true : undefined}
                      aria-describedby={errors[f.key]
                        ? `cf-${f.key}-err`
                        : undefined}
                      className={cls(f.key)}
                    />
                    {errors[f.key] && (
                      <p id={`cf-${f.key}-err`} className="ct-err" role="alert">
                        {errors[f.key]}
                      </p>
                    )}
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cf-message"
                    className="text-[0.8125rem] font-bold"
                  >
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your idea, project, or opportunity."
                    value={values.message}
                    onChange={set("message")}
                    disabled={sending}
                    required
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message
                      ? "cf-message-err"
                      : undefined}
                    className={cls("message")}
                  />
                  <div className="flex min-h-[18px] items-center justify-between gap-3">
                    <span
                      id="cf-message-err"
                      className="ct-err"
                      role={errors.message ? "alert" : undefined}
                    >
                      {errors.message}
                    </span>
                    <span className="shrink-0 font-mono text-[0.72rem] text-muted">
                      {msgLen} / 10 min
                    </span>
                  </div>
                </div>

                {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
                <div
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="cf-website">Leave this field empty</label>
                  <input
                    id="cf-website"
                    ref={honeypot}
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="ct-send w-full sm:w-auto"
                    disabled={sending}
                  >
                    {sending
                      ? (
                        <>
                          <Icon
                            name="loader"
                            size={17}
                            className="animate-spin motion-reduce:animate-none"
                          />{" "}
                          Sending...
                        </>
                      )
                      : (
                        <>
                          Send Message{" "}
                          <Icon name="send" size={17} strokeWidth={2.2} />
                        </>
                      )}
                  </button>
                </div>

                <div role="status" aria-live="polite">
                  {status.kind === "info" && (
                    <p className="rounded-lg bg-surface-2 p-3 text-sm text-muted">
                      {status.text}
                    </p>
                  )}
                  {status.kind === "error" && (
                    <p
                      className="flex items-start gap-2 rounded-lg p-3 text-sm"
                      style={{
                        border:
                          "1px solid color-mix(in srgb, var(--c-rose) 50%, transparent)",
                        background:
                          "color-mix(in srgb, var(--c-rose) 10%, transparent)",
                      }}
                      role="alert"
                    >
                      <Icon
                        name="alert"
                        size={18}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--c-rose)" }}
                      />
                      {status.text}
                    </p>
                  )}
                </div>
              </form>
            )}
        </div>
      </div>
    </div>
  );
}
