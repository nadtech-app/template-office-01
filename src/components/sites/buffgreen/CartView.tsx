"use client";
import Link from "next/link";
import { ShoppingCart, Trash2 } from "lucide-react";
import { site, vnd } from "@/lib/data";
import { clearCart, setQty, useCart } from "./cart";

export default function CartView() {
  const items = useCart();
  const total = items.reduce((s, i) => s + (i.price ?? 0) * i.qty, 0);
  if (!items.length)
    return (
      <>
        <h1 className="mb-6 text-2xl font-bold uppercase text-black">Giỏ hàng rỗng</h1>
        <div className="mx-auto max-w-[600px] rounded-[20px] border border-line bg-[#f5f5f7] p-10 text-center">
          <ShoppingCart className="mx-auto mb-4 text-sale" size={64} />
          <p className="mb-4">Hiện tại, Giỏ hàng của bạn đang trống.</p>
          <Link href="/" className="btn-primary w-full">Tiếp tục mua hàng →</Link>
        </div>
      </>
    );
  const order = items.map((i) => `- ${i.title} x${i.qty}: ${vnd((i.price ?? 0) * i.qty)}`).join("\n");
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold uppercase text-black">Giỏ hàng</h1>
      <div className="divide-y divide-line rounded-[20px] border border-line">
        {items.map((i) => (
          <div key={i.href} className="flex items-center gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={i.image!} alt="" className="size-20 rounded-lg object-contain" />
            <div className="flex-1">
              <Link href={i.href} className="font-medium text-black hover:text-primary">{i.title}</Link>
              <p className="text-primary">{vnd(i.price)}</p>
            </div>
            <input aria-label="Số lượng" type="number" min={1} value={i.qty} onChange={(e) => setQty(i.href, Math.max(1, +e.target.value || 1))} className="w-16 rounded-lg border border-line px-2 py-1" />
            <button aria-label="Xóa" onClick={() => setQty(i.href, 0)} className="text-sale"><Trash2 size={18} /></button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
        <span className="text-lg">Tổng cộng: <b className="text-primary">{vnd(total)}</b></span>
        <button onClick={clearCart} className="rounded-[25px] border border-line px-5 py-2">Xóa giỏ hàng</button>
        <a
          className="btn-primary"
          href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Đặt hàng BuffGreen")}&body=${encodeURIComponent(`${order}\n\nTổng: ${vnd(total)}\n\nHọ tên:\nĐiện thoại:\nĐịa chỉ giao hàng:`)}`}
        >
          Đặt hàng qua email
        </a>
      </div>
    </>
  );
}
