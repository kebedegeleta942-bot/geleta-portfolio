import { useState, type CSSProperties, type PointerEvent } from "react";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";

export interface Mindset {
  title: string;
  text: string;
  color: string;
  icon: IconName;
  chips: string[];
  watermark: string;
}

/** Moves the card's light to the pointer (CSS variables only, no re-render). */
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function MindsetCard({ item, index }: { item: Mindset; index: number }) {
  // "Click to pin" keeps the card lit, like a hover that stays.
  const [pinned, setPinned] = useState(false);
  return (
    <Reveal as="li" delay={index * 80} className="min-w-0">
      <div
        className={`cwrap mc-wrap${pinned ? " is-pinned" : ""}`}
        style={{ "--c": item.color, "--d": `${index * 0.9}s` } as CSSProperties}
        onPointerMove={trackPointer}
      >
        <div className="cr-b1" aria-hidden="true" />
        <div className="cr-b2" aria-hidden="true" />
        <div className="cr-floor" aria-hidden="true" />

        <article className="cr-card mc-card">
          <div className="cr-spot" aria-hidden="true" />
          <div className="cr-edge" aria-hidden="true" />
          <div className="cr-lamp" aria-hidden="true" />
          <p className="cr-wm mc-wm" aria-hidden="true">
            {item.watermark}
          </p>

          <div className="mc-body">
            <div className="flex items-start justify-between gap-3">
              <span className="mc-icon" aria-hidden="true">
                <Icon name={item.icon} size={22} />
              </span>
              <span className="mc-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mc-title">{item.title}</h3>
            <p className="mc-text">{item.text}</p>

            <ul className="mc-chips">
              {item.chips.map((c) => (
                <li key={c} className="mc-chip">
                  {c}
                </li>
              ))}
            </ul>

            <button type="button" className="mc-pin" aria-pressed={pinned} onClick={() => setPinned((p) => !p)}>
              <i aria-hidden="true" />
              {pinned ? "Pinned" : "Click to pin"}
            </button>
          </div>
        </article>
      </div>
    </Reveal>
  );
}
