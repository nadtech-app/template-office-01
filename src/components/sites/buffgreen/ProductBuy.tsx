"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addToCart } from "./cart";

type Item = { href: string; title: string; image: string | null; price: number | null };

export default function ProductBuy({ item }: { item: Item }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const router = useRouter();
  return (
    <div className="grid grid-cols-12 items-end gap-3">
      <div className="col-span-4 lg:col-span-2">
        <span className="mb-1 block text-sm">Số lượng:</span>
        <div className="flex h-12 items-center rounded-[25px] border border-line">
          <button className="w-8" aria-label="Giảm" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
          <input
            aria-label="Số lượng"
            value={qty}
            onChange={(e) => setQty(Math.min(9999, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))}
            className="w-full min-w-0 text-center outline-none"
          />
          <button className="w-8" aria-label="Tăng" onClick={() => setQty(Math.min(9999, qty + 1))}>+</button>
        </div>
      </div>
      <button
        className="btn-primary col-span-8 h-12 lg:col-span-5"
        onClick={() => {
          addToCart(item, qty);
          router.push("/gio-hang.html");
        }}
      >
        Mua ngay
      </button>
      <button
        className="col-span-12 h-12 rounded-[25px] border border-[#333] font-medium uppercase hover:bg-[#f5f5f7] lg:col-span-5"
        onClick={() => {
          addToCart(item, qty);
          setAdded(true);
        }}
      >
        {added ? "Đã thêm vào giỏ ✓" : "Thêm vào giỏ hàng"}
      </button>
    </div>
  );
}
