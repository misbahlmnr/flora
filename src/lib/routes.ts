export const routes = {
  home: "/",
  catalog: "/katalog",
  about: "/tentang",
  contact: "/kontak",
  product: (slug: string) => `/katalog/${encodeURIComponent(slug)}`,
} as const;
