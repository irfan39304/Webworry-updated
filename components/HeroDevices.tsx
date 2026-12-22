import { Icon, type IconName } from "./Icon";
import PriceTag from "./PriceTag";
import DesignPreview, { BrowserFrame, PhoneFrame } from "./DesignPreview";
import { designs, getDesign } from "@/lib/designs";

/** Browser + phone mock-up of a real design, used as the hero picture on inner pages. */
export default function HeroDevices({
  design,
  phone,
  url = "yourbusiness.com",
  chips = [],
  sticker,
}: {
  design: string;
  phone?: string;
  url?: string;
  chips?: { icon: IconName; text: string }[];
  sticker?: { small: string; big: string };
}) {
  const main = getDesign(design) ?? designs[0];
  const mob = getDesign(phone ?? "") ?? main;
  return (
    <div className="hd" aria-hidden="true">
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
      {chips.slice(0, 3).map((c, i) => (
        <div className={`fchip hd-c${i + 1}`} key={c.text}>
          <Icon name={c.icon} size={16} /> {c.text}
        </div>
      ))}
      {sticker && (
        <PriceTag className="hd-tag">
          <small>{sticker.small}</small> <b>{sticker.big}</b>
        </PriceTag>
      )}
    </div>
  );
}
