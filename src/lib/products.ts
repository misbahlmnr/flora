import { getCollection, type CollectionEntry } from "astro:content";
import { site } from "./site";

export type Product = CollectionEntry<"products">;

export function cardTitle(title: string): string {
  const space = title.indexOf(" ");
  if (space === -1) return title;

  return `${title.slice(0, space)}\n${title.slice(space + 1)}`;
}

export async function getProducts(): Promise<Product[]> {
  const products = await getCollection("products");

  return products.sort((a, b) => {
    const order =
      (a.data.order ?? Number.MAX_SAFE_INTEGER) -
      (b.data.order ?? Number.MAX_SAFE_INTEGER);
    if (order !== 0) return order;

    return a.data.title.localeCompare(b.data.title, site.lang);
  });
}
