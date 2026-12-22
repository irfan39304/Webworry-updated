import { themeItems } from "./Hero";
import ThemeShowcase from "./ThemeShowcase";
import { designs } from "@/lib/designs";

/** The theme picker as a section of its own, for pages other than the home page. */
export default function ThemePreview() {
  return (
    <section className="sec" id="preview" aria-labelledby="preview-title">
      <div className="wrap">
        <div className="head">
          <h2 id="preview-title">See it with your own business name</h2>
          <p className="lead">Pick your kind of business, type your name and choose a color. The preview changes as you go.</p>
        </div>
        <ThemeShowcase items={themeItems()} total={designs.length} />
      </div>
    </section>
  );
}
