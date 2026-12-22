import { Facebook, Globe, Instagram, Linkedin, type LucideIcon } from "lucide-react";

const known: [host: string, name: string, icon: LucideIcon][] = [
  ["linkedin.com", "LinkedIn", Linkedin],
  ["facebook.com", "Facebook", Facebook],
  ["instagram.com", "Instagram", Instagram],
];
const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const find = (url: string) => known.find(([h]) => hostOf(url) === h || hostOf(url).endsWith(`.${h}`));

export const socialName = (url: string) => find(url)?.[1] ?? hostOf(url);

export default function SocialIcon({ url }: { url: string }) {
  const Cmp = find(url)?.[2] ?? Globe;
  return <Cmp size={15} aria-hidden="true" strokeWidth={2} />;
}
