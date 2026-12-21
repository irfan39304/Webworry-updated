/** Color themes per industry. t1/t2 = main + accent, tb = background, ti = ink, tg = light surface. */
export type Theme = { name: string; t1: string; t2: string; tb: string; ti: string; tg: string; dark?: boolean };

export const themes: Record<string, Theme> = {
  restaurants: { name: "Warm kitchen", t1: "#c2410c", t2: "#f59e0b", tb: "#fff1de", ti: "#2b1408", tg: "#fffaf3" },
  "gyms-fitness": { name: "Iron & neon", t1: "#c8ff3e", t2: "#ff3d71", tb: "#161a1f", ti: "#f4f6f8", tg: "#242a31", dark: true },
  salons: { name: "Gold & noir", t1: "#d4a24c", t2: "#f0d9a8", tb: "#1c1816", ti: "#f7efe2", tg: "#2a2420", dark: true },
  "home-services": { name: "Trusty blue", t1: "#1d4ed8", t2: "#f97316", tb: "#e8f0ff", ti: "#0f1d3a", tg: "#ffffff" },
  "real-estate": { name: "Navy & brass", t1: "#1f3a5f", t2: "#b88a44", tb: "#eef2f7", ti: "#14233a", tg: "#ffffff" },
  clinics: { name: "Calm teal", t1: "#0d9488", t2: "#38bdf8", tb: "#e6f7f5", ti: "#0b2a2b", tg: "#ffffff" },
  photographers: { name: "Studio mono", t1: "#222222", t2: "#ff5a36", tb: "#f2efe9", ti: "#111111", tg: "#ffffff" },
  "online-stores": { name: "Pop commerce", t1: "#e11d74", t2: "#7c3aed", tb: "#fff0f7", ti: "#2a0b1c", tg: "#ffffff" },
  startups: { name: "Launch night", t1: "#7c5cff", t2: "#22d3ee", tb: "#0f1020", ti: "#f1f0ff", tg: "#1b1d36", dark: true },
  "professional-services": { name: "Boardroom", t1: "#10213a", t2: "#c19a49", tb: "#f3f1ec", ti: "#10213a", tg: "#ffffff" },
};

export const fallbackTheme: Theme = themes.startups;

export const getTheme = (slug?: string): Theme => (slug && themes[slug]) || fallbackTheme;

export const themeVars = (t: Theme, over?: { t1: string; t2: string }) =>
  ({ "--t1": over?.t1 ?? t.t1, "--t2": over?.t2 ?? t.t2, "--tb": t.tb, "--ti": t.ti, "--tg": t.tg }) as Record<string, string>;
