import { Anton, Cormorant_Garamond, DM_Serif_Display, Space_Grotesk } from "next/font/google";

// Display faces used only inside theme previews. preload:false so they never slow down pages
// that don't show a preview; the browser fetches them only when preview text needs them.
const dmserif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--tf-dmserif", display: "swap", preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--tf-cormorant", display: "swap", preload: false });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--tf-anton", display: "swap", preload: false });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--tf-grotesk", display: "swap", preload: false });

export const themeFontVars = [dmserif.variable, cormorant.variable, anton.variable, grotesk.variable].join(" ");
