"use client";
import { useSyncExternalStore } from "react";

// shortcut: cart lives in localStorage only (no backend); orders go out by mailto.
export type CartItem = { href: string; title: string; image: string | null; price: number | null; qty: number };
const KEY = "buffgreen-cart";
const EVT = "buffgreen-cart";
const EMPTY: CartItem[] = [];
let cache: { raw: string | null; items: CartItem[] } = { raw: null, items: EMPTY };

function read(): CartItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw !== cache.raw) {
    try {
      cache = { raw, items: raw ? JSON.parse(raw) : EMPTY };
    } catch {
      cache = { raw, items: EMPTY };
    }
  }
  return cache.items;
}

function write(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  window.dispatchEvent(new Event(EVT));
}

export function addToCart(item: Omit<CartItem, "qty">, qty = 1) {
  const items = read();
  const hit = items.find((i) => i.href === item.href);
  write(hit ? items.map((i) => (i === hit ? { ...i, qty: i.qty + qty } : i)) : [...items, { ...item, qty }]);
}

export function setQty(href: string, qty: number) {
  write(read().flatMap((i) => (i.href !== href ? [i] : qty > 0 ? [{ ...i, qty }] : [])));
}

export function clearCart() {
  write([]);
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);
