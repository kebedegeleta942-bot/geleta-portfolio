import { useCallback, useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copied" | "failed";

/** Copies text to the clipboard and reports the result for ~1.8s. Never throws (clipboard can be blocked). */
export function useCopy() {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => globalThis.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    globalThis.clearTimeout(timer.current);
    timer.current = globalThis.setTimeout(() => setState("idle"), 1800);
  }, []);

  return { state, copy };
}
