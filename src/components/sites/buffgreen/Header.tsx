"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import { site } from "@/lib/data";
import { useCart } from "./cart";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const count = useCart().reduce((n, i) => n + i.qty, 0);
  const router = useRouter();
  const path = usePathname();
  const go = (s: string) => {
    setSearch(false);
    router.push(`/search?s=${encodeURIComponent(s)}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      <nav className="flex h-[70px] items-center gap-4 px-3 xl:px-[60px]">
        <button className="text-2xl xl:hidden" aria-label="Mở menu" onClick={() => setMenu(true)}>
          <Menu />
        </button>
        <Link href="/" className="shrink-0 xl:min-w-[250px]" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo!} alt={site.name} className="h-[40px] w-auto xl:h-[50px]" />
        </Link>
        <ul className="hidden flex-1 items-center justify-center gap-1 xl:flex">
          {site.menu.map((m) => (
            <li key={m.href}>
              <Link
                href={m.href}
                className={`whitespace-nowrap px-[10px] py-2 text-[14px] font-medium uppercase hover:text-primary ${path === m.href ? "text-primary" : "text-black"}`}
              >
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <button aria-label="Tìm kiếm" className="grid size-10 place-items-center" onClick={() => setSearch(true)}>
            <Search size={22} />
          </button>
          <Link href="/gio-hang.html" aria-label="Giỏ hàng" className="relative grid size-10 place-items-center">
            <ShoppingCart size={22} />
            <span className="absolute right-0 top-0 grid size-[18px] place-items-center rounded-full bg-sale text-[11px] text-white">
              {count}
            </span>
          </Link>
          <a href={`tel:${site.contact.phone}`} className="btn-primary hidden !px-4 !py-2 xl:inline-flex">
            <Phone size={16} />
            <span>{site.contact.phoneDisplay}</span>
          </a>
        </div>
      </nav>

      {/* mobile menu */}
      <div className={`fixed inset-0 z-50 bg-black/40 transition xl:hidden ${menu ? "visible opacity-100" : "invisible opacity-0"}`} onClick={() => setMenu(false)}>
        <div
          className={`h-full w-[300px] max-w-[85%] bg-white p-5 transition-transform ${menu ? "translate-x-0" : "-translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button aria-label="Đóng menu" className="mb-4 ml-auto block" onClick={() => setMenu(false)}>
            <X />
          </button>
          <ul>
            {site.menu.map((m) => (
              <li key={m.href} className="border-b border-line">
                <Link href={m.href} onClick={() => setMenu(false)} className="block py-3 font-medium uppercase hover:text-primary">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* search overlay */}
      {search && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setSearch(false)}>
          <div className="bg-white px-4 py-10" onClick={(e) => e.stopPropagation()}>
            <div className="relative mx-auto max-w-[700px]">
              <button aria-label="Đóng" className="absolute -top-8 right-0" onClick={() => setSearch(false)}>
                <X />
              </button>
              <form
                className="flex rounded-[25px] border border-line p-1"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (q.trim()) go(q.trim());
                }}
              >
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Nhập từ khóa tìm kiếm..."
                  className="min-w-0 flex-1 bg-transparent px-4 outline-none"
                />
                <button className="btn-primary !py-2">
                  <Search size={16} />
                  <span className="hidden sm:inline">Tìm kiếm</span>
                </button>
              </form>
              <div className="mt-4 flex flex-wrap gap-2">
                {site.searchSuggestions.map((s) => (
                  <button key={s} onClick={() => go(s)} className="rounded-full bg-soft px-3 py-1 text-sm hover:text-primary">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
