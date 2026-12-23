import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type Props = {
  title: string;
  intro: string;
  /** Buttons under the introduction. */
  actions?: ReactNode;
  /** Shown in the right-hand column. */
  visual?: ReactNode;
  /** Shown behind the text, bleeding off the right-hand side. */
  photo?: ReactNode;
  /** Pages between Home and this one, ending with this page. */
  crumbs?: Crumb[];
  className?: string;
};

export function PageHero({
  title,
  intro,
  actions,
  visual,
  photo,
  crumbs,
  className = "",
}: Props) {
  const plain = !visual && !photo;
  return (
    <section className={`ph${plain ? " plain" : ""} ${className}`.trim()}>
      {photo && <div className="photo">{photo}</div>}
      <div className="w">
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          <h1>{title}</h1>
          <p className="in">{intro}</p>
          {actions && <div className="acts">{actions}</div>}
        </div>
        {visual}
      </div>
    </section>
  );
}
