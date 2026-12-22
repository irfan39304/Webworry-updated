import type { ReactNode } from "react";

/** WebWorry's signature: a real price tag on a string. It swings gently from the point where it hangs. */
export default function PriceTag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`ptag ${className}`}>
      <span className="ptag-string" aria-hidden="true" />
      <span className="ptag-shadow" aria-hidden="true" />
      <span className="ptag-body">{children}</span>
    </span>
  );
}
