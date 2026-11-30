import { Phone } from "lucide-react";
import { site } from "@/lib/data";

const c = site.contact;
export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 left-3 z-40 flex flex-col items-start gap-3">
      <a href={c.zalo} target="_blank" rel="noopener" aria-label="Chat Zalo" className="grid size-12 place-items-center rounded-full border-2 border-[#0068ff] bg-white text-xs font-bold text-[#0068ff] shadow">
        Zalo
      </a>
      <a href={`tel:${c.phone}`} className="flex items-center gap-2 rounded-full bg-sale py-1 pl-1 pr-4 text-white shadow-lg">
        <span className="grid size-9 place-items-center rounded-full border-2 border-white"><Phone size={16} /></span>
        <span className="leading-tight">
          <span className="block text-[10px]">Gọi tư vấn &amp; báo giá</span>
          <span className="block font-bold">{c.phoneDisplay}</span>
        </span>
      </a>
    </div>
  );
}
