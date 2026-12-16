import Link from "next/link";
import { Spread } from "@/components/Spread";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Jsonld, breadcrumb } from "@/components/Jsonld";
import { getPosts } from "@/lib/posts";

export const revalidate = 300;

export const metadata = {
  title: "GFRP & FRP Rebar Machine & Plant Engineering Guides",
  description:
    "Engineering notes from running a GFRP rebar line in Pithampur: multi-strand pultrusion economics, IS 18256:2023 testing, resin cure, and machinery evaluation.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <Jsonld data={breadcrumb([["Home", "/"], ["Blog", "/blog"]])} />
      <Spread
        here="/blog"
        eyebrow="Engineering Notes"
        title="What we have learned running the line."
        answer="Field notes on making GFRP rebar in India: conversion cost arithmetic, IS 18256 compliance, and the mechanical checks that only surface during multi-shift operation."
        img="/img/control-panel.jpg"
        alt="Powtran VFD drive readout on the Composite Tech CT6 line at Pithampur"
        cap="Drive readout · Pithampur shop floor"
      >
        <div className="posts">
          {posts.map((p) => (
            <Link className="post" key={p.slug} href={`/blog/${p.slug}`}>
              <span className="dt">
                {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <h2>{p.title}</h2>
              <p>{p.summary}</p>
            </Link>
          ))}
        </div>

        <div className="ctaBox" style={{ marginTop: 46 }}>
          <div>
            <span className="k">Setting Up a GFRP Plant?</span>
            <h3>Compare CT4 / CT6 machine specs against budget lines</h3>
            <p>
              Calculate your conversion cost per kilogram or book a four-hour live factory trial in Pithampur.
            </p>
          </div>
          <div className="ctaBtns">
            <TrackedWhatsApp source="blog_index" label="WhatsApp Our Plant Team" />
            <Link className="btnGhost" href="/machines">
              Explore Machine Lines →
            </Link>
          </div>
        </div>
      </Spread>
    </>
  );
}
