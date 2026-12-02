import type { CSSProperties } from "react";
import { Icon } from "./Icon.tsx";
import type { Interest, InterestStage } from "../data/interests.ts";

/** Dot style encodes the stage: filled = building, ring = practicing, dashed = exploring. */
export const stageDot: Record<InterestStage, string> = {
  Building: "st-building",
  Practicing: "st-practicing",
  Exploring: "st-exploring",
};

export function InterestCard(
  { item, index, className = "" }: {
    item: Interest;
    index: number;
    className?: string;
  },
) {
  return (
    <article
      className={`fcard h-full min-h-[20rem] ${className}`}
      style={{ "--c": item.color } as CSSProperties}
    >
      <div className="fcard-glow" aria-hidden="true" />
      <p
        className="fcard-wm"
        aria-hidden="true"
        style={{ fontSize: item.watermark.size }}
      >
        {item.watermark.text.replace("\\n", "\n")}
      </p>

      <div className="relative z-[1] flex h-full flex-col gap-3.5 p-6">
        <div className="flex items-start justify-between">
          <span className="fcard-icon">
            <Icon name={item.icon} size={22} />
          </span>
          <span
            className="font-mono text-[0.8rem]"
            style={{ color: "var(--c)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight">
          {item.title}
        </h3>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          {item.description}
        </p>

        <p className="mt-auto flex items-center gap-2.5 border-t border-line pt-4 text-[0.8rem] text-fg/80">
          <span
            className={`inline-block h-[9px] w-[9px] rounded-full ${
              stageDot[item.stage]
            }`}
            aria-hidden="true"
          />
          <span className="sr-only">Status:</span>
          {item.stage}
        </p>
      </div>
    </article>
  );
}
