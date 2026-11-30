"use client";
import Link from "next/link";
import { useState } from "react";
import { categories, type Card } from "@/lib/data";
import ProductCard from "./ProductCard";

const f = categories.filters;
const SORTS: ((a: Card, b: Card) => number)[] = [
  () => 0,
  (a, b) => (a.price ?? 0) - (b.price ?? 0),
  (a, b) => (b.price ?? 0) - (a.price ?? 0),
  (a, b) => a.title.localeCompare(b.title, "vi"),
  (a, b) => b.title.localeCompare(a.title, "vi"),
];
const TYPES = [
  { label: "Giảm giá", test: (p: Card) => !!p.oldPrice && !!p.price && p.oldPrice > p.price },
  { label: "Mới", test: (p: Card) => p.badgeType === "new" },
  { label: "HOT", test: (p: Card) => p.badge === "HOT" },
];

export default function CategoryList({ items, current }: { items: Card[]; current: string }) {
  const [price, setPrice] = useState(0);
  const [sort, setSort] = useState(0);
  const [types, setTypes] = useState<number[]>([]);
  const r = f.prices[price];
  const list = items
    .filter((p) => !price || ((p.price ?? 0) >= r.from && (!r.to || (p.price ?? 0) < r.to)))
    .filter((p) => types.every((t) => TYPES[t].test(p)))
    .sort(SORTS[sort]);

  const side = "mb-4 text-lg font-semibold uppercase text-black";
  return (
    <div className="flex flex-col-reverse gap-8 xl:flex-row">
      <aside className="xl:w-1/4">
        <p className={side}>Danh mục</p>
        <ul className="mb-8 space-y-2">
          {f.categories.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={c.href === current ? "font-medium text-primary" : "hover:text-primary"}>{c.label}</Link>
            </li>
          ))}
        </ul>
        <p className={side}>Khoảng giá</p>
        <ul className="space-y-2">
          {f.prices.map((p, i) => (
            <li key={p.label}>
              <button onClick={() => setPrice(i)} className={i === price ? "font-medium text-primary" : "hover:text-primary"}>{p.label}</button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex-1">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-4">
            {TYPES.map((t, i) => (
              <label key={t.label} className="flex items-center gap-1 text-sm">
                <input type="checkbox" checked={types.includes(i)} onChange={(e) => setTypes(e.target.checked ? [...types, i] : types.filter((x) => x !== i))} />
                {t.label}
              </label>
            ))}
          </div>
          <label className="text-sm">
            Xếp theo:{" "}
            <select value={sort} onChange={(e) => setSort(+e.target.value)} className="rounded-[25px] border border-line px-3 py-1">
              {f.sorts.map((s, i) => <option key={s} value={i}>{s}</option>)}
            </select>
          </label>
        </div>
        {list.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {list.map((p) => <ProductCard key={p.href} p={p} />)}
          </div>
        ) : (
          <p className="py-10 text-center">Không có sản phẩm phù hợp.</p>
        )}
      </div>
    </div>
  );
}
