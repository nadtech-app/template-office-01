import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { home, postCards, site } from "@/lib/data";
import Carousel from "@/components/sites/buffgreen/Carousel";
import ProductCard from "@/components/sites/buffgreen/ProductCard";
import NewsCard from "@/components/sites/buffgreen/NewsCard";

const Head = ({ title, href }: { title: string; href: string }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <h2 className="box-title">{title}</h2>
    <Link href={href} className="btn-default">Xem thêm <ArrowRight size={16} /></Link>
  </div>
);

export default function Home() {
  return (
    <>
      <section className="container-x">
        <Carousel slide="w-full" gap={0} autoplay={5000}>
          {home.banners.map((b, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={b} alt="" className="w-full rounded-[20px]" />
          ))}
        </Carousel>
      </section>

      <section className="inner-x grid gap-6 py-10 lg:grid-cols-3">
        {home.benefits.map((b) => (
          <div key={b.title} className="flex items-center gap-4">
            <div className="size-[50px] shrink-0 fill-primary text-primary [&_svg]:size-full" dangerouslySetInnerHTML={{ __html: b.svg }} />
            <div>
              <h4 className="text-[120%] font-semibold text-black">{b.title}</h4>
              <p>{b.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {home.productSections.map((s) => (
        <section key={s.title} className={s.bg ? "container-x pb-10" : "container-x py-10"}>
          <div className={s.bg ? "rounded-[30px] bg-soft py-10" : ""}>
            <div className="inner-x">
              <Head title={s.title} href={s.href} />
              <div className="mb-12">
                <Carousel slide="w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]">
                  {s.items.map((p) => <ProductCard key={p.href} p={p} />)}
                </Carousel>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="container-x grid gap-5 py-10 md:grid-cols-3">
        {home.ads.map((a, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={a.image!} alt="" loading="lazy" className="w-full rounded-[20px]" />
        ))}
      </section>

      <section className="container-x py-10">
        <div className="rounded-[30px] bg-soft py-10">
          <div className="inner-x">
            <Head title="Tin tức mới" href="/tin-tuc.html" />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {postCards.slice(0, 3).map((n) => <NewsCard key={n.href} n={n} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="inner-x py-10">
        <h2 className="box-title mb-5">Khách hàng của chúng tôi</h2>
        <Carousel slide="w-[calc((100%-40px)/3)] lg:w-[calc((100%-100px)/6)]">
          {home.partners.map((src, i) => (
            <div key={i} className="grid h-[110px] place-items-center rounded-[20px] border border-line bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src!} alt="" loading="lazy" className="max-h-full object-contain" />
            </div>
          ))}
        </Carousel>
      </section>

      <section className="container-x py-10">
        <div className="grid items-center gap-8 rounded-[30px] bg-soft p-6 md:p-10 lg:grid-cols-2 lg:px-[60px]">
          <div>
            <p className="mb-1 text-xl font-bold uppercase text-primary">{home.about.subtitle}</p>
            <h2 className="box-title mb-5">{home.about.title}</h2>
            <div className="detail-content" dangerouslySetInnerHTML={{ __html: home.about.html }} />
            <a href={`tel:${site.contact.phone}`} className="btn-primary"><Phone size={16} /> Gọi tư vấn &amp; Báo giá</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={home.about.image!} alt="BuffGreen" loading="lazy" className="w-full rounded-[20px]" />
        </div>
      </section>
    </>
  );
}
