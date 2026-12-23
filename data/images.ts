/** Images in public/images. `small` is the width of the "-sm" version, where there is one. */
export const images = {
  about: { width: 1600, height: 946, small: 800 },
  "barber-desk": { width: 1600, height: 1000, small: 800 },
  "barber-phone": { width: 585, height: 1266, small: undefined },
  "clinic-desk": { width: 1600, height: 1000, small: 800 },
  "clinic-phone": { width: 585, height: 1266, small: undefined },
  contact: { width: 1100, height: 922, small: 800 },
  faq: { width: 1000, height: 667, small: undefined },
  "florist-desk": { width: 1600, height: 1000, small: 800 },
  "florist-phone": { width: 585, height: 1266, small: undefined },
  "furniture-desk": { width: 1600, height: 1000, small: 800 },
  "furniture-phone": { width: 585, height: 1266, small: undefined },
  "hero-cafe": { width: 1700, height: 1288, small: 800 },
  "hero-founder": { width: 1700, height: 1304, small: 800 },
  "hero-maker": { width: 1700, height: 1288, small: 800 },
  "law-desk": { width: 1600, height: 1000, small: 800 },
  "law-phone": { width: 585, height: 1266, small: undefined },
  logo: { width: 640, height: 131, small: undefined },
  "logo-full": { width: 1000, height: 222, small: undefined },
  maker: { width: 1100, height: 1187, small: 800 },
  planning: { width: 900, height: 703, small: undefined },
  "restaurant-desk": { width: 1600, height: 1000, small: 800 },
  "restaurant-phone": { width: 585, height: 1266, small: undefined },
  "startup-desk": { width: 1600, height: 1000, small: 800 },
  "startup-phone": { width: 585, height: 1266, small: undefined },
  "store-desk": { width: 1600, height: 1000, small: 800 },
  "store-phone": { width: 585, height: 1266, small: undefined },
} as const satisfies Record<
  string,
  { width: number; height: number; small?: number }
>;

export type ImageName = keyof typeof images;
