import Link from "next/link";
import { Spread } from "@/components/Spread";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Jsonld, breadcrumb } from "@/components/Jsonld";
import { AUDIT, AUDIT_INTRO, BUYER_CHECKS } from "@/content/site";

export const metadata = {
  title: "The 17-Point GFRP & FRP Rebar Line Audit — Test Any Machine Before Buying",
  description:
    "Seventeen tests to run on any GFRP/FRP rebar production line, ours included. Power draw per kg, heating zones, caterpillar pullers, and IS 18256 compliance. Names no brand, recommends no machine.",
  alternates: { canonical: "/before-you-buy" },
};

export default function Audit() {
  let n = 0;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AUDIT.flatMap((g) =>
      g.items.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      }))
    ),
  };

  return (
    <>
      <Jsonld data={faq} />
      <Jsonld data={breadcrumb([["Home","/"],["Before you buy","/before-you-buy"]])} />
      <Spread
        here="/before-you-buy" eyebrow="Before you buy any line"
        title="Seventeen tests. Run them on ours too."
        answer="Grouped the way a buyer actually thinks: what it costs to run, whether the bar passes, and whether the line keeps going."
        img="/img/line-drawing.jpg"
        alt="Composite Tech CT.0419.004 GFRP rebar line engineering layout and station drawing"
        cap="Installation drawing CT.0419.004 · tolerances & stations"
      >
        <p style={{ fontSize: 15.5, color: "var(--soft)", fontWeight: 300, maxWidth: "48rem", marginBottom: 8 }}>
          {AUDIT_INTRO}
        </p>
        <p style={{ fontSize: 15.5, color: "var(--soft)", fontWeight: 300, maxWidth: "48rem",
                    borderLeft: "2px solid var(--o)", paddingLeft: 16, margin: "26px 0 8px" }}>
          One thing the list will not tell you. This industry is new in India, so you need a mentor and operating plant partner on your side, not just an equipment seller. The day a line stops, what matters is whether the supplier knows how to diagnose chemistry and tooling live.
        </p>
        <section>
          <h2 className="grp">First, three questions about you</h2>
          <div className="lst">
            {BUYER_CHECKS.map(([t, d], i) => (
              <div key={t} style={{ display: "contents" }}>
                <span className="sec">{String.fromCharCode(65 + i)}</span>
                <div className="itm"><strong>{t}</strong><span>{d}</span></div>
              </div>
            ))}
          </div>
        </section>
        {AUDIT.map((g) => (
          <section key={g.group}>
            <h2 className="grp">{g.group}</h2>
            <div className="lst">
              {g.items.map(([t, d]) => {
                n += 1;
                return (
                  <div key={t} style={{ display: "contents" }}>
                    <span className="sec">{String(n).padStart(2, "0")}</span>
                    <div className="itm"><strong>{t}</strong><span>{d}</span></div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <div className="ctaBox" style={{ marginTop: 46 }}>
          <div>
            <span className="k">Put Us Through All 17 Tests</span>
            <h3>Inspect our CT6 line running mid-shift in Pithampur</h3>
            <p>
              Bring your own stopwatch, caliper, and power-meter check to Sector 3, Pithampur. Measure continuous four-hour performance in person.
            </p>
          </div>
          <div className="ctaBtns">
            <TrackedWhatsApp source="audit_page" label="Book Pithampur Audit on WhatsApp" />
            <Link className="btnGhost" href="/visit#enquiry">
              Schedule Trial Form →
            </Link>
          </div>
        </div>
      </Spread>
    </>
  );
}
