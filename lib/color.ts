/** Small WCAG colour helpers for the theme previews. */
const rgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const luminance = (c: number[]) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number[], b: number[]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The same hue, darkened or lightened only as much as needed to be readable as text on `bg`. */
export function readable(color: string, bg: string, target = 4.6): string {
  const back = rgb(bg);
  const toward = luminance(back) > 0.3 ? 0 : 255;
  const base = rgb(color);
  for (let t = 0; t <= 1; t += 0.04) {
    const mix = base.map((v) => Math.round(v + (toward - v) * t));
    if (contrast(mix, back) >= target) return `rgb(${mix.join(" ")})`;
  }
  return toward ? "#fff" : "#000";
}
