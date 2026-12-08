import { createClient } from "next-sanity";
import { demoProducts, type Product } from "./content";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const isSanityConfigured = Boolean(projectId);

const client = projectId ? createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-05",
  useCdn: false,
}) : null;

const projection = `{
  "id": _id,
  title,
  "slug": slug.current,
  category,
  brand,
  country,
  composition,
  size,
  description,
  price,
  featured,
  "images": images[].asset->url
}`;

export async function getProducts(): Promise<Product[]> {
  if (!client) return demoProducts;
  return client.fetch(`*[_type == "product" && defined(slug.current)] | order(featured desc, _createdAt desc) ${projection}`, {}, { cache: "no-store" });
}

export async function getProduct(slug: string): Promise<Product | null> {
  if (!client) return demoProducts.find((product) => product.slug === slug) || null;
  return client.fetch(`*[_type == "product" && slug.current == $slug][0] ${projection}`, { slug }, { cache: "no-store" });
}
