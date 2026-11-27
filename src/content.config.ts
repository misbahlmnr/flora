import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const products = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      imageAlt: z.string(),
      light: z.string(),
      water: z.string(),
      care: z.string(),
      order: z.number().int().positive().optional(),
      category: z.string().optional(),
      price: z.number().nonnegative().optional(),
    }),
});

export const collections = { products };
