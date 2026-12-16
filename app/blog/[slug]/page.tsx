import { notFound } from "next/navigation";
import Link from "next/link";
import { Spread } from "@/components/Spread";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Jsonld, breadcrumb } from "@/components/Jsonld";
import { getPost, getPosts } from "@/lib/posts";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.summary, publishedTime: p.date },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.summary,
    datePublished: p.date,
    dateModified: p.date,
    url: `${SITE_URL}/blog/${p.slug}`,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <>
      <Jsonld data={article} />
      <Jsonld data={breadcrumb([["Home","/"],["Blog","/blog"],[p.title,`/blog/${p.slug}`]])} />
      <Spread
        here="/blog"
        eyebrow={new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
        title={p.title} answer={p.summary}
        img={p.img?.src ?? "/img/control-panel.jpg"}
        alt={p.img?.alt ?? "Line control panel at the Pithampur plant"}
        cap={p.img?.cap ?? "Line controls · Pithampur"}
      >
        <article className="prose">
          {p.body.length === 0 ? (
            <p>This post was added in the CMS and has no body stored here yet.</p>
          ) : (
            p.body.map((b, i) =>
              b.t === "h" ? <h2 key={i}>{b.x}</h2> : <p key={i}>{b.x}</p>
            )
          )}
        </article>
        <div className="ctaBox" style={{ marginTop: 42 }}>
          <div>
            <span className="k">Planning a Plant in India?</span>
            <h3>Compare Composite Tech CT4 / CT6 Specs &amp; Conversion Cost</h3>
            <p>
              Watch a 4-hour live run in Pithampur, inspect actual kWh/kg meter draw, or request machinery pricing on WhatsApp.
            </p>
          </div>
          <div className="ctaBtns">
            <TrackedWhatsApp
              source={`blog_${p.slug}`}
              label="Request Machine Quote on WhatsApp"
              message={`Hi, I read your article "${p.title}" and want details/quotation on Composite Tech GFRP rebar lines.`}
            />
            <Link className="btnGhost" href="/#calculator">
              Run Payback Calculator →
            </Link>
            <Link className="btnGhost" href="/machines">
              View All Machines →
            </Link>
          </div>
        </div>

        <p style={{ marginTop: 28 }}>
          <Link className="lnk" href="/blog">← All engineering notes</Link>
        </p>
      </Spread>
    </>
  );
}
