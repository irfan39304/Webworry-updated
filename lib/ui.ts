import type { CSSProperties } from "react";

/** Stagger helper for scroll-reveal animations: <div data-reveal style={d(0.1)} /> */
export const d = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;
