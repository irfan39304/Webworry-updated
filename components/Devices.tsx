import type { Concept } from "@/data/work";
import { Picture } from "./Picture";

export const LAPTOP_SIZES = "(max-width: 940px) 86vw, 660px";

/** A concept design shown on a computer and a phone. */
export function Devices({
  concept,
  fading,
}: {
  concept: Concept;
  fading?: boolean;
}) {
  const kind = concept.label.toLowerCase();
  return (
    <div className={`dev${fading ? " sw" : ""}`}>
      <div className="lap">
        <Picture
          name={`${concept.slug}-desk`}
          alt={`Concept ${kind} website on a computer`}
          sizes={LAPTOP_SIZES}
        />
      </div>
      <div className="pho">
        <Picture
          name={`${concept.slug}-phone`}
          alt={`Concept ${kind} website on a phone`}
        />
      </div>
    </div>
  );
}
