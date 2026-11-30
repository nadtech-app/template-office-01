import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone, RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import { categories, pages, postCards, posts, products, site, vnd } from "@/lib/data";
import PageHero from "@/components/sites/buffgreen/PageHero";
import ProductCard from "@/components/sites/buffgreen/ProductCard";
import NewsCard from "@/components/sites/buffgreen/NewsCard";
import Gallery from "@/components/sites/buffgreen/Gallery";
import ProductBuy from "@/components/sites/buffgreen/ProductBuy";
import CategoryList from "@/components/sites/buffgreen/CategoryList";
import ContactForm from "@/components/sites/buffgreen/ContactForm";
import CartView from "@/components/sites/buffgreen/CartView";
import Carousel from "@/components/sites/buffgreen/Carousel";

type Props = { params: Promise<{ slug: string }> };
const PAGE_SLUGS = ["gioi-thieu-558c.html", "tin-tuc.html", "lien-he.html"] as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return [...products, ...posts, ...categories.list, ...PAGE_SLUGS.map((slug) => ({ slug })), { slug: "gio-hang.html" }].map((x) => ({ slug: x.slug.replace(/\.html$/, "") }));
}

const find = (slug: string) =>
  products.find((p) => p.slug === slug) ?? posts.find((p) => p.slug === slug) ?? categories.list.find((c) => c.slug === slug) ?? (pages as Record<string, { title: string }>)[slug];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug + ".html";
  return { title: slug === "gio-hang.html" ? "Giỏ hàng" : find(slug)?.title };
}

const policyIcons = [RotateCcw, Truck, ShieldCheck];

export default async function Page({ params }: Props) {
  const slug = (await params).slug + ".html";
  const c = site.contact;

  if (slug === "gio-hang.html")
    return <section className="inner-x py-10"><CartView /></section>;

  const product = products.find((p) => p.slug === slug);
  if (product) {
    const old = product.oldPrice && product.price && product.oldPrice > product.price ? product.oldPrice : null;
    return (
      <>
        <PageHero title={product.title} crumbs={product.crumbs} />
        <section className="inner-x py-10">
          <div className="grid gap-8 xl:grid-cols-[5fr_7fr] xl:gap-12 [&>*]:min-w-0">
            <Gallery images={product.images} alt={product.title} />
            <div className="space-y-5">
              <p className="flex items-center gap-1 text-[#ffc107]">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}
                <span className="ml-1 text-sm text-ink">{product.rating}</span>
              </p>
              <div className="flex flex-wrap gap-x-6 text-sm">
                {product.meta.map(([k, v]) => <p key={k}>{k}: <b className="font-semibold">{v}</b></p>)}
              </div>
              <div className="detail-content" dangerouslySetInnerHTML={{ __html: product.info }} />
              <p>
                {old && <span className="mr-3 text-lg text-[#999] line-through">{vnd(old)}</span>}
                <span className="text-3xl font-bold text-primary">{vnd(product.price)}</span>
              </p>
              <ProductBuy item={{ href: `/${product.slug}`, title: product.title, image: product.images[0], price: product.price }} />
              <ul className="space-y-2">
                {product.policy.map((t, i) => {
                  const I = policyIcons[i % 3];
                  return <li key={t} className="flex items-center gap-2"><I size={16} className="text-primary" />{t}</li>;
                })}
              </ul>
            </div>
          </div>
          <article className="mx-auto mt-12 max-w-[900px]">
            <h3 className="mb-4 text-2xl font-semibold text-black">Mô tả chi tiết</h3>
            <div className="detail-content" dangerouslySetInnerHTML={{ __html: product.content }} />
          </article>
          {product.related.length > 0 && (
            <div className="mt-12">
              <h2 className="box-title mb-5">Sản phẩm liên quan</h2>
              <Carousel slide="w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]">
                {product.related.map((p) => <ProductCard key={p.href} p={p} />)}
              </Carousel>
            </div>
          )}
        </section>
      </>
    );
  }

  const post = posts.find((p) => p.slug === slug);
  if (post)
    return (
      <>
        <PageHero title={post.title} crumbs={post.crumbs} />
        <section className="inner-x py-10">
          <article className="mx-auto max-w-[900px]">
            <p className="mb-4 flex flex-wrap justify-end gap-x-4 text-sm">
              <span>{post.category}</span>
              <span>Tác giả: <a href="/author/buffgreen-72r.html" className="font-medium text-black">BuffGreen</a></span>
              <time>Cập nhật lúc: {post.date}</time>
            </p>
            <div className="detail-content" dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>
          <h2 className="box-title mb-5 mt-12">Bài viết liên quan</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {post.related.map((n) => <NewsCard key={n.href} n={n} />)}
          </div>
        </section>
      </>
    );

  const cat = categories.list.find((x) => x.slug === slug);
  if (cat)
    return (
      <>
        <PageHero title={cat.title} crumbs={cat.crumbs} />
        <section className="inner-x py-10"><CategoryList items={cat.items} current={`/${slug}`} /></section>
      </>
    );

  const page = pages[slug as (typeof PAGE_SLUGS)[number]];
  if (!page) notFound();
  return (
    <>
      <PageHero title={page.title} crumbs={page.crumbs} />
      {slug === "tin-tuc.html" ? (
        <section className="inner-x grid gap-6 py-10 md:grid-cols-2 xl:grid-cols-3">
          {postCards.map((n) => <NewsCard key={n.href} n={n} />)}
        </section>
      ) : slug === "lien-he.html" ? (
        <section className="container-x py-10">
          <div className="grid items-center gap-8 rounded-[30px] bg-soft p-6 md:p-10 lg:grid-cols-2">
            <div className="space-y-6">
              {[
                [MapPin, "Địa chỉ", <a key="a" href={c.mapUrl} target="_blank" rel="noopener">{c.address}</a>],
                [Phone, "Hotline (24/7)", <a key="p" href={`tel:${c.phone}`}>{c.phoneDisplay}</a>],
                [Mail, "Email", <a key="e" href={`mailto:${c.email}`}>{c.email}</a>],
                [Clock, "Thời gian làm việc", site.hours.map((h) => <span key={h} className="block">{h}</span>)],
              ].map(([I, label, body]) => {
                const Icon = I as typeof Phone;
                return (
                  <div key={label as string} className="flex items-center gap-4">
                    <span className="grid size-[50px] shrink-0 place-items-center rounded-full bg-primary text-white"><Icon size={22} /></span>
                    <div>
                      <p className="font-semibold text-black">{label as string}</p>
                      <div className="text-sm">{body as React.ReactNode}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <ContactForm />
          </div>
          <iframe title="Bản đồ" src={c.mapEmbed} loading="lazy" className="mt-10 h-[450px] w-full rounded-[20px] border-0" />
        </section>
      ) : (
        <section className="inner-x py-10">
          <article className="detail-content mx-auto max-w-[900px]" dangerouslySetInnerHTML={{ __html: page.html }} />
        </section>
      )}
    </>
  );
}
