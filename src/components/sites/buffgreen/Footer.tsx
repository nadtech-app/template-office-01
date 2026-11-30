import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data";

const c = site.contact;
const fb = (
  <svg viewBox="0 0 320 512" className="size-[14px] fill-current" aria-hidden>
    <path d="M279 288l14-93h-89v-60c0-25 13-50 53-50h40V6S260 0 225 0c-73 0-121 44-121 125v70H23v93h81v224h100V288z" />
  </svg>
);

export const socials = [
  { label: "Facebook", href: c.facebook, icon: fb },
  { label: "Zalo", href: c.zalo, icon: <span className="text-[10px] font-bold">Zalo</span> },
];

export default function Footer() {
  return (
    <footer className="bg-white pt-[60px] text-[#555]">
      <div className="inner-x grid gap-8 md:grid-cols-2 xl:grid-cols-[4fr_2fr_2fr_4fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo!} alt="Logo" className="mb-5 w-[250px]" />
          <p className="mb-4">{site.footer.about}</p>
          <ul className="flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-10 place-items-center rounded-full border border-line text-black hover:border-primary hover:bg-primary hover:text-white">
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {site.footer.columns.map((col) => (
          <div key={col.title}>
            <p className="mb-5 inline-block border-b-[3px] border-primary pb-2 font-semibold uppercase text-black xl:text-lg">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="font-medium hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="space-y-2">
          <p className="mb-5 inline-block border-b-[3px] border-primary pb-2 font-semibold uppercase text-black xl:text-lg">Liên hệ &amp; Tư vấn</p>
          <p className="flex items-center gap-2"><Phone size={16} /> Hotline: <a href={`tel:${c.phone}`} className="font-semibold text-black">{c.phoneDisplay}</a></p>
          <p className="flex items-center gap-2"><Mail size={16} /> Email: <a href={`mailto:${c.email}`} className="font-semibold text-black">{c.email}</a></p>
          <p className="flex items-center gap-2"><MapPin size={16} /> Địa chỉ: <a href={c.mapUrl} target="_blank" rel="noopener" className="hover:text-primary">{c.address}</a></p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.footer.badge!} alt="Thông báo Website với Bộ Công Thương" className="mt-3 w-[150px]" />
        </div>
      </div>
      <div className="inner-x mt-10 flex flex-wrap justify-center gap-x-4 gap-y-1 py-5 text-center text-sm">
        <span>Copyright© 2026 - {site.name}</span>
        <span>
          Design &amp; development by{" "}
          <a href="https://nadtech.app/" target="_blank" rel="noopener" className="font-semibold text-primary">
            NAD
          </a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
        </span>
      </div>
    </footer>
  );
}
