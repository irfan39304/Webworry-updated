import DesignPreview, { BrowserFrame, PhoneFrame } from "./DesignPreview";
import PreviewForm from "./PreviewForm";
import PreviewTitle from "./PreviewTitle";
import ThemeShowcase from "./ThemeShowcase";
import { designs } from "@/lib/designs";

/** "See your website before you pay": type a name, pick a colour and an industry, and real themes change to match. */
export default function ThemePreview() {
  const items = designs.slice(0, 6).map((ds) => ({
    slug: ds.slug,
    name: ds.name,
    category: ds.category,
    desktop: (
      <BrowserFrame>
        <DesignPreview design={ds} />
      </BrowserFrame>
    ),
    phone: (
      <PhoneFrame>
        <DesignPreview design={ds} mobile />
      </PhoneFrame>
    ),
  }));
  return (
    <section className="sec on-sun pv-sec" id="preview" aria-labelledby="preview-title">
      <div className="wrap">
        <div className="pv-head">
          <PreviewTitle />
          <PreviewForm />
        </div>
        <ThemeShowcase items={items} total={designs.length} />
      </div>
    </section>
  );
}
