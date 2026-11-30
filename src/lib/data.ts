import site from "@/data/site.json";
import home from "@/data/home.json";
import products from "@/data/products.json";
import posts from "@/data/posts.json";
import categories from "@/data/categories.json";
import pages from "@/data/pages.json";

export { site, home, products, posts, categories, pages };

export type Card = {
  title: string;
  href: string;
  image: string | null;
  price: number | null;
  oldPrice: number | null;
  badge: string | null;
  badgeType: string | null;
};
export type News = (typeof posts)[number]["related"][number];
export type Crumb = { label: string; href: string };

export const vnd = (n: number | null | undefined) =>
  n == null ? "Liên hệ" : `${n.toLocaleString("en-US")} đ`;

// Post list rows in the shape of the news cards used on listings.
export const postCards: News[] = posts.map((p) => ({
  title: p.title,
  href: `/${p.slug}`,
  image: p.image,
  date: p.date,
  excerpt: p.excerpt,
  category: p.category,
}));
