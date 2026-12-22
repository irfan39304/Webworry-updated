import localFont from "next/font/local";

// Display faces used only inside theme previews. preload:false so they never slow down pages
// that don't show a preview; the browser fetches them only when preview text needs them.
const dmserif = localFont({
  src: [
    { path: "./fonts/dm-serif-display-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-serif-display-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--tf-dmserif", display: "swap", preload: false, adjustFontFallback: "Times New Roman",
});
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--tf-cormorant", display: "swap", preload: false, adjustFontFallback: "Times New Roman",
});
const anton = localFont({ src: "./fonts/anton.woff2", weight: "400", variable: "--tf-anton", display: "swap", preload: false });
const grotesk = localFont({ src: "./fonts/space-grotesk.woff2", weight: "300 700", variable: "--tf-grotesk", display: "swap", preload: false });

export const themeFontVars = [dmserif.variable, cormorant.variable, anton.variable, grotesk.variable].join(" ");
