"use client";
import { useSearchParams } from "next/navigation";
import { postCards, products, type Card } from "@/lib/data";
import ProductCard from "./ProductCard";
import NewsCard from "./NewsCard";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

export default function SearchResults() {
  const q = useSearchParams().get("s") ?? "";
  const words = norm(q).split(/\s+/).filter(Boolean);
  const hit = (t: string) => words.length > 0 && words.every((w) => norm(t).includes(w));
  const cards: Card[] = products.filter((p) => hit(p.title)).map((p) => ({
    title: p.title, href: `/${p.slug}`, image: p.images[0], price: p.price, oldPrice: p.oldPrice, badge: null, badgeType: null,
  }));
  const news = postCards.filter((n) => hit(n.title));
  return (
    <>
      <p className="mb-6">Kết quả cho “<b>{q}</b>”: {cards.length + news.length}</p>
      <div className="mb-10 grid grid-cols-2 gap-5 md:grid-cols-4">{cards.map((p) => <ProductCard key={p.href} p={p} />)}</div>
      <div className="grid gap-6 md:grid-cols-3">{news.map((n) => <NewsCard key={n.href} n={n} />)}</div>
    </>
  );
}
