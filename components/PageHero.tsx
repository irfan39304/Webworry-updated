import type { ReactNode } from "react";

type Props = {
  title: string;
  intro: string;
  /** Buttons under the introduction. */
  actions?: ReactNode;
  /** Shown in the right-hand column. */
  visual?: ReactNode;
  /** Shown behind the text, bleeding off the right-hand side. */
  photo?: ReactNode;
  className?: string;
};

export function PageHero({
  title,
  intro,
  actions,
  visual,
  photo,
  className = "",
}: Props) {
  const plain = !visual && !photo;
  return (
    <section className={`ph${plain ? " plain" : ""} ${className}`.trim()}>
      {photo && <div className="photo">{photo}</div>}
      <div className="w">
        <div>
          <h1>{title}</h1>
          <p className="in">{intro}</p>
          {actions && <div className="acts">{actions}</div>}
        </div>
        {visual}
      </div>
    </section>
  );
}
