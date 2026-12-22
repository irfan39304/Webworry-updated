import type { CSSProperties } from "react";
import DesignPreview, { BrowserFrame, PhoneFrame } from "./DesignPreview";
import { designs, getDesign } from "@/lib/designs";

/** Browser + phone mock-up of a real design, used as the hero picture on inner pages. */
export default function HeroDevices({
  design,
  phone,
  url = "yourbusiness.com",
}: {
  design: string;
  phone?: string;
  url?: string;
}) {
  const main = getDesign(design) ?? designs[0];
  const mob = getDesign(phone ?? "") ?? main;
  return (
    <div className="hd" aria-hidden="true" style={{ "--tint-ac": main.palette.ac } as CSSProperties}>
      <div className="hd-browser">
        <BrowserFrame url={url}>
          <DesignPreview design={main} />
        </BrowserFrame>
      </div>
      <div className="hd-phone">
        <PhoneFrame>
          <DesignPreview design={mob} mobile />
        </PhoneFrame>
      </div>
    </div>
  );
}
