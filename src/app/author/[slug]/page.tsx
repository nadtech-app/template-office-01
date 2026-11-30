import { pages } from "@/lib/data";
import PageHero from "@/components/sites/buffgreen/PageHero";
import NewsCard from "@/components/sites/buffgreen/NewsCard";

export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: "buffgreen-72r" }];
export const metadata = { title: "BuffGreen" };

export default function Author() {
  const a = pages["author/buffgreen-72r.html"];
  return (
    <>
      <PageHero title={a.title} crumbs={a.crumbs} />
      <section className="inner-x grid gap-6 py-10 md:grid-cols-2 xl:grid-cols-3">
        {a.posts.map((n) => <NewsCard key={n.href} n={n} />)}
      </section>
    </>
  );
}
