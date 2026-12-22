import { readable } from "./color";

/** Colours a visitor can try on the theme previews. `ink` is the text colour that sits on top of `hex`. */
const base = [
  { id: "red", name: "Red", hex: "#d22f27", ink: "#ffffff" },
  { id: "orange", name: "Orange", hex: "#f07f13", ink: "#0b0b14" },
  { id: "gold", name: "Gold", hex: "#e3b341", ink: "#0b0b14" },
  { id: "green", name: "Green", hex: "#1c7c45", ink: "#ffffff" },
  { id: "teal", name: "Teal", hex: "#0c7c86", ink: "#ffffff" },
  { id: "blue", name: "Blue", hex: "#1f5fe0", ink: "#ffffff" },
  { id: "purple", name: "Purple", hex: "#7a3fd1", ink: "#ffffff" },
  { id: "pink", name: "Pink", hex: "#d62976", ink: "#ffffff" },
];

export const brandColors = base.map((c) => ({
  ...c,
  /** same hue, readable as text on a dark theme and on a light one */
  onDark: readable(c.hex, "#1f1813", 7),
  onLight: readable(c.hex, "#ffffff", 6.5),
}));

export const getBrandColor = (id?: string) => brandColors.find((c) => c.id === id);
