import type { LucideIcon } from "lucide-react";

export function Icon({
  as: Glyph,
  className = "",
}: {
  as: LucideIcon;
  className?: string;
}) {
  return (
    <Glyph
      className={`i ${className}`.trim()}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}
