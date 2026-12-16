import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import PaybackCalculator from "@/components/PaybackCalculator";
import EnquiryForm from "@/components/EnquiryForm";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Nav, Foot } from "@/components/Chrome";
import { Jsonld, organisation, productsCatalog, faqSchema } from "@/components/Jsonld";
import {
  HERO,
  FACTS,
  HOME_ROWS,
  LINE_COMPARISON,
  FAILURE_MODES,
  HOME_FAQS,
  COUNTRIES_NOTE,
  BIAS,
  MACHINES,
} from "@/content/site";

export const metadata = {
  title: "GFRP & FRP Rebar Production Lines in India | Composite Tech Machines",
  description:
    "We manufacture GFRP rebar on a Composite Tech line at our own factory in Pithampur. Continuous pultrusion machinery (CT2, CT4, CT6), CNC stirrup benders, and mesh lines for IS 18256 compliance.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Jsonld data={organisation} />
      <Jsonld data={productsCatalog} />
      <Jsonld data={faqSchema(HOME_FAQS)} />
      <Nav here="/" />
      <main>
        <section className="lat">
          <HeroVideo />
          <div className="veil" />
          <div className="say">
            <span className="k">{HERO.eyebrow}</span>
            <h1>
              {HERO.title} <em>{HERO.titleQuiet}</em>
            </h1>
            <p className="sub">{HERO.sub}</p>
            <div className="acts">
              <a className="btnPrimary" href="#calculator">
                Calculate Cost/kg & Payback ↓
              </a>
              <TrackedWhatsApp
                source="home_hero"
                label="Get Machine Quote on WhatsApp"
                className="btnWa"
              />
              <Link className="btnGhost" href="/visit">
                Book 4-Hour Pithampur Trial →
              </Link>
            </div>
          </div>
        </section>

        <section className="facts" aria-label="Plant economics benchmarks">
          {FACTS.map((f) => (
            <div className="f" key={f.label}>
              <b>{f.value}</b>
              <span>{f.label}</span>
            </div>
          ))}
        </section>

        <section className="rows">
          {HOME_ROWS.map((r) => (
            <div key={r.title} style={{ display: "contents" }}>
              <span className="rlab">{r.label}</span>
              <div className="rval">
                <strong>{r.title}</strong>
                <span>{r.body}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="bodyBand" aria-labelledby="compare-heading">
          <span className="k">Commercial Reality</span>
          <h2 id="compare-heading" className="grp" style={{ marginTop: 8, marginBottom: 12 }}>
            Budget Assembled Line vs Composite Tech Line
          </h2>
          <p className="sectionIntro">
            Indian buyers often compare an ₹18–25 lakh 2-strand copy against an industrial 4 or 6 strand line on sticker price alone. Monthly plant P&amp;L is decided by conversion cost per kilogram.
          </p>

          <div tabIndex={0} role="region" aria-labelledby="compare-heading" className="compWrap">
            <table className="compTable">
              <thead>
                <tr>
                  <th scope="col">Operating Metric</th>
                  <th scope="col" className="colWarn">Low-Cost Line (1–2 Strand)</th>
                  <th scope="col" className="colGood">Composite Tech (CT4 / CT6)</th>
                </tr>
              </thead>
              <tbody>
                {LINE_COMPARISON.map((row) => (
                  <tr key={row.param}>
                    <th scope="row">{row.param}</th>
                    <td data-label="Low-Cost Line">{row.cheap}</td>
                    <td data-label="Composite Tech" className="cellGood">{row.ct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bodyBand" id="calculator" aria-label="Payback calculator">
          <PaybackCalculator />
        </section>

        <section className="bodyBand" style={{ paddingBottom: 24 }}>
          <span className="k">The Machines</span>
          <h2 className="grp" style={{ marginTop: 8, marginBottom: 12 }}>
            GFRP &amp; FRP Rebar Machinery Lines
          </h2>
          <p className="sectionIntro">
            Engineered in Moldova by Composite Tech and operated commercially at our Pithampur plant. Straight multi-strand lines, CNC stirrup benders, and composite mesh systems.
          </p>

          <div style={{ display: "grid", gap: 0 }}>
            {MACHINES.map((m) => (
              <div className="mach" key={m.slug}>
                <div className="machMain">
                  <div className="machThumbWrap">
                    <Link href={`/machines/${m.slug}`}>
                      <Image
                        src={m.img}
                        alt={m.imgAlt}
                        width={640}
                        height={400}
                        loading="lazy"
                        sizes="(max-width: 860px) 100vw, 280px"
                        className="machThumb"
                      />
                    </Link>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 26, margin: 0, fontWeight: 700 }}>
                      <Link href={`/machines/${m.slug}`} style={{ color: "inherit" }}>
                        {m.name}
                      </Link>
                    </h3>
                    <span className="role">{m.role}</span>
                    <p className="blurb">{m.blurb}</p>
                    <div className="machLinks">
                      <Link className="lnk" href={`/machines/${m.slug}`}>
                        View specifications →
                      </Link>
                      <Link className="lnk q" href={`/visit?machine=${m.slug}#enquiry`}>
                        Request quote
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="specs">
                  {m.specs.map(([v, l]) => (
                    <div className="spec" key={l}>
                      <b>{v}</b>
                      <span>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bodyBand" aria-labelledby="failures-heading">
          <span className="k">Engineering Risks</span>
          <h2 id="failures-heading" className="grp" style={{ marginTop: 8, marginBottom: 18 }}>
            Four operational failures that sink budget lines
          </h2>
          <div className="failGrid">
            {FAILURE_MODES.map((f) => (
              <article className="failCard" key={f.num}>
                <span className="failNum">{f.num}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 22 }}>
            <Link className="lnk" href="/before-you-buy">
              Run our 17-point machine audit before buying →
            </Link>
          </p>
        </section>

        <section className="bodyBand" aria-labelledby="faq-heading">
          <span className="k">Buyer Questions</span>
          <h2 id="faq-heading" className="grp" style={{ marginTop: 8, marginBottom: 20 }}>
            Frequently asked plant setup questions
          </h2>
          <div className="faqList">
            {HOME_FAQS.map((item) => (
              <div className="faqItem" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bodyBand" id="enquire" aria-labelledby="enquire-heading">
          <div className="homeEnquiryGrid">
            <div>
              <span className="k">Book Live Pithampur Run</span>
              <h2 id="enquire-heading" className="grp" style={{ marginTop: 8, marginBottom: 14 }}>
                Watch four hours of continuous production in Pithampur
              </h2>
              <p style={{ fontSize: 16, color: "var(--soft)", fontWeight: 300, lineHeight: 1.7, maxWidth: "46ch" }}>
                {BIAS}
              </p>
              <div style={{ marginTop: 24 }}>
                <TrackedWhatsApp source="home_bottom" label="Message us on WhatsApp" />
              </div>
              <p className="note" style={{ margin: "24px 0 0" }}>
                {COUNTRIES_NOTE}
              </p>
            </div>

            <div className="formCard">
              <span className="k">Request machine details &amp; layout</span>
              <p style={{ fontSize: 14, color: "var(--dim)", fontWeight: 300, marginTop: 8 }}>
                Share your mobile number and target capacity. Our plant team replies with power requirements, floor dimensions, and trial dates.
              </p>
              <EnquiryForm source="home_bottom" />
            </div>
          </div>
        </section>
      </main>
      <Foot />
    </>
  );
}
