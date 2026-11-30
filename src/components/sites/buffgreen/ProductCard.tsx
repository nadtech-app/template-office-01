"use client";
import Link from "next/link";
import { Ellipsis, ShoppingCart } from "lucide-react";
import { vnd, type Card } from "@/lib/data";
import { addToCart } from "./cart";

export default function ProductCard({ p }: { p: Card }) {
  const old = p.oldPrice && p.price && p.oldPrice > p.price ? p.oldPrice : null;
  return (
    <div className="group h-full">
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-white p-5">
        <Link href={p.href} title={p.title} className="block overflow-hidden rounded-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image!} alt={p.title} loading="lazy" className="aspect-square w-full object-contain transition duration-500 group-hover:scale-110" />
        </Link>
        <div className="absolute inset-x-5 bottom-5 flex translate-y-4 gap-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 max-xl:hidden">
          <button
            onClick={() => addToCart({ href: p.href, title: p.title, image: p.image, price: p.price })}
            className="btn-primary flex-1 !px-2 !py-2 !text-xs !normal-case"
          >
            <ShoppingCart size={14} /> Thêm vào giỏ
          </button>
          <Link href={p.href} title={p.title} className="grid size-9 place-items-center rounded-full bg-navy text-white">
            <Ellipsis size={16} />
          </Link>
        </div>
        {p.badge && (
          <span
            className={`absolute top-0 px-3 py-1 text-sm font-medium text-white ${p.badgeType === "new" ? "left-0 rounded-br-[10px] bg-primary" : "right-0 rounded-bl-[10px] bg-sale"}`}
          >
            {p.badge}
          </span>
        )}
      </div>
      <div className="px-2 pt-4 text-center">
        <h3 className="mb-2 line-clamp-2 font-medium text-black hover:text-primary">
          <Link href={p.href}>{p.title}</Link>
        </h3>
        <div className="flex flex-col items-center">
          {old && <span className="text-[110%] font-medium italic text-primary/40 line-through">{vnd(old)}</span>}
          <span className="text-[120%] font-semibold text-primary">{vnd(p.price)}</span>
        </div>
      </div>
    </div>
  );
}
