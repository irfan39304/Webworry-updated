"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import { getTheme, themeVars } from "@/lib/themes";

/** Photo frame for industry pages: tinted with the industry's colors, with a gentle mouse parallax and tilt. */
export default function SceneStage({
  kind,
  badge,
  photo,
  photoAlt,
  priority,
}: {
  /** industry slug, used for the frame's colors */
  kind: string;
  badge?: string;
  /** real photo served from /public/images */
  photo: string;
  /** what the photo shows (for screen readers and Google Images) */
  photoAlt?: string;
  priority?: boolean;
}) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--tx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    e.currentTarget.style.setProperty("--ty", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--tx", "0");
    e.currentTarget.style.setProperty("--ty", "0");
  };

  return (
    <div className="stage" onPointerMove={onMove} onPointerLeave={onLeave} style={themeVars(getTheme(kind))}>
      {badge && <span className="stage-badge">{badge}</span>}
      <div className="stage-tilt">
        <Image className="photo" src={photo} alt={photoAlt ?? badge ?? ""} width={1600} height={1200} sizes="(max-width: 900px) 100vw, 560px" priority={priority} />
      </div>
    </div>
  );
}
