import type { CSSProperties, ReactNode } from "react";
import { ContactForm } from "../components/ContactForm.tsx";
import { Icon } from "../components/Icon.tsx";
import { Reveal } from "../components/Reveal.tsx";
import {
  availability,
  type ContactMethod,
  contactMethods,
  links,
} from "../data/contact.ts";
import { useCopy } from "../hooks/useCopy.ts";
import { techIcons } from "../data/techIcons.ts";

function MethodIcon(
  { icon, size = 20 }: { icon: ContactMethod["icon"]; size?: number },
) {
  if (icon === "github-brand" || icon === "telegram-brand") {
    const d = icon === "github-brand" ? techIcons.github : techIcons.telegram;
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d={d} />
      </svg>
    );
  }
  return <Icon name={icon} size={size} />;
}

function RowBody({ m, children }: { m: ContactMethod; children?: ReactNode }) {
  return (
    <>
      <span className="ct-sheen" aria-hidden="true" />
      <span className="ct-tile">
        <MethodIcon icon={m.icon} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="ct-label">{m.label}</span>
        {children}
      </span>
    </>
  );
}

/** Email row: the address is a mailto link and a Copy button sits beside it. */
function EmailRow({ m }: { m: ContactMethod }) {
  const { state, copy } = useCopy();
  return (
    <div className="ct-row ct-hov" style={{ "--c": m.color } as CSSProperties}>
      <RowBody m={m}>
        <a href={m.href ?? undefined} className="ct-val ct-val-link">
          {m.value}
        </a>
      </RowBody>
      <button
        type="button"
        className="ct-copy"
        onClick={() =>
          copy(m.value ?? "")}
        aria-label="Copy email address"
      >
        <Icon name={state === "copied" ? "check" : "copy"} size={14} />
        <span className="ct-copy-t" aria-live="polite">
          {state === "copied"
            ? "Copied"
            : state === "failed"
            ? "Couldn't copy"
            : "Copy"}
        </span>
      </button>
    </div>
  );
}

/** One row in the contact list. Clickable when a real value exists, otherwise a clear placeholder. */
function MethodRow({ m }: { m: ContactMethod }) {
  const style = { "--c": m.color } as CSSProperties;

  if (m.key === "email" && m.value && m.href) return <EmailRow m={m} />;

  if (m.value && m.href) {
    return (
      <a
        href={m.href}
        target={m.external ? "_blank" : undefined}
        rel={m.external ? "noopener noreferrer" : undefined}
        className="ct-row"
        style={style}
      >
        <RowBody m={m}>
          <span className="ct-val">{m.value}</span>
        </RowBody>
        <Icon name="arrow-up-right" size={18} className="ct-arrow" />
      </a>
    );
  }

  if (m.key === "location") {
    return (
      <div className="ct-row ct-hov" style={style}>
        <RowBody m={m}>
          <span className="ct-val">{m.value}</span>
        </RowBody>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-line p-3.5">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted"
        style={{ border: "1px dashed var(--line)" }}
      >
        <MethodIcon icon={m.icon} />
      </span>
      <span className="min-w-0">
        <span className="ct-label">{m.label}</span>
        <span className="block break-words text-sm text-muted">
          [Add yours: {m.placeholder}]
        </span>
      </span>
    </div>
  );
}

/** Renders a link when a real URL exists, otherwise a visibly disabled button (never a dead link). */
function ResumeAction() {
  const cls = "btn btn-ghost w-full sm:w-auto";
  if (!links.cv) {
    return (
      <span
        className={`${cls} cursor-not-allowed opacity-50`}
        role="link"
        aria-disabled="true"
        title="Add your resume link in src/data/profile.ts"
      >
        <Icon name="file-text" size={16} /> View Resume
      </span>
    );
  }
  return (
    <a
      href={links.cv}
      className={cls}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="file-text" size={16} /> View Resume
    </a>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="ct-section relative overflow-hidden border-t border-line py-20 md:py-28"
      aria-labelledby="contact-title"
    >
      <div className="ct-grid" aria-hidden="true" />
      <div className="ct-glow" aria-hidden="true" />

      <div className="container-page ct-cols relative z-[1]">
        <div className="min-w-0">
          <Reveal>
            <p className="ct-eyebrow">
              <span className="ct-eyebrow-line" aria-hidden="true" />
              <span>
                08 <span aria-hidden="true">/</span> Contact
              </span>
            </p>
            <h2 id="contact-title" className="ct-title mt-6">
              Have an Idea? Let&apos;s Build Something Meaningful.
            </h2>
            <div className="mt-6 max-w-[520px] space-y-3.5 text-base leading-[1.7] text-muted md:text-[1.0625rem]">
              <p>
                I&apos;m always interested in connecting with people, exploring
                innovative ideas, collaborating on meaningful projects, and
                discussing how technology can solve real-world problems.
              </p>
              <p>
                Whether you have a project in mind, an interesting opportunity,
                a technical question, or simply want to exchange ideas, I&apos;d
                be happy to hear from you.
              </p>
            </div>

            {availability.open && (
              <p className="ct-live mt-6">
                <span className="ct-live-dot" aria-hidden="true" />
                {availability.label}
              </p>
            )}
          </Reveal>

          <Reveal delay={80} className="mt-8">
            <ul className="max-w-[520px] space-y-3">
              {contactMethods.map((m) => (
                <li key={m.key}>
                  <MethodRow m={m} />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="mt-6">
            <ResumeAction />
          </Reveal>
        </div>

        <Reveal delay={100} className="min-w-0">
          <div className="mx-auto w-full max-w-[520px] px-3.5 py-3.5">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
