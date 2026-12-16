import { notFound } from "next/navigation";
import Link from "next/link";
import { Spread } from "@/components/Spread";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Jsonld, breadcrumb } from "@/components/Jsonld";
import { MACHINES, STATIONS, BENT_STATIONS, MESH_STATIONS, MATERIALS_NOTE } from "@/content/site";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return MACHINES.map((m) => ({ model: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ model: string }> }) {
  const { model } = await params;
  const m = MACHINES.find((x) => x.slug === model);
  if (!m) return {};
  return {
    title: m.seoTitle,
    description: `${m.blurb} Operating commercially at our Pithampur GFRP rebar factory.`,
    alternates: { canonical: `/machines/${m.slug}` },
  };
}

export default async function Model({ params }: { params: Promise<{ model: string }> }) {
  const { model } = await params;
  const m = MACHINES.find((x) => x.slug === model);
  if (!m) notFound();

  const stations =
    m.kind === "bent" ? BENT_STATIONS : m.kind === "mesh" ? MESH_STATIONS : STATIONS;

  const machinePage = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    name: m.seoTitle,
    description: m.blurb,
    url: `${SITE_URL}/machines/${m.slug}`,
    mainEntity: {
      "@type": "Thing",
      name: `Composite Tech ${m.name}`,
      description: m.blurb,
      brand: { "@type": "Brand", name: "Composite Tech" },
      additionalProperty: m.specs.map(([v, l]) => ({
        "@type": "PropertyValue",
        name: l,
        value: v,
      })),
    },
  };

  return (
    <>
      <Jsonld data={machinePage} />
      <Jsonld data={breadcrumb([["Home", "/"], ["Machines", "/machines"], [m.name, `/machines/${m.slug}`]])} />
      <Spread
        here="/machines"
        eyebrow={m.role}
        title={`Composite Tech ${m.name}`}
        answer={m.blurb}
        img={m.img}
        alt={m.imgAlt}
        cap={m.imgCap}
      >
        <div className="specs">
          {m.specs.map(([v, l]) => (
            <div className="spec" key={l}>
              <b>{v}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 46 }}>
          <h2 className="grp">
            {m.kind === "bent"
              ? "How the CNC bent line operates"
              : m.kind === "mesh"
                ? "Inside the composite mesh line"
                : "Stations in the straight rebar line"}
          </h2>
          <div className="stations">
            {stations.map(([n, t, d]) => (
              <div className="stn" key={n}>
                <i>{n}</i>
                <b>{t}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13.5, color: "var(--dim)", fontWeight: 300, marginTop: 16 }}>
            {MATERIALS_NOTE}
          </p>
        </div>

        <div className="ctaBox" style={{ marginTop: 46 }}>
          <div>
            <span className="k">Next Step · {m.name}</span>
            <h3>Get pricing, power load &amp; Pithampur trial availability</h3>
            <p>
              Speak directly with our operating team in Pithampur. Watch a live multi-hour shift before committing capex.
            </p>
          </div>
          <div className="ctaBtns">
            <TrackedWhatsApp
              source={`machine_${m.slug}`}
              label={`WhatsApp for ${m.name} Quote`}
              message={`Hi, please share specifications, power load, and quotation details for the Composite Tech ${m.name} line.`}
            />
            <Link className="btnGhost" href={`/visit?machine=${m.slug}#enquiry`}>
              Book Pithampur Trial →
            </Link>
          </div>
        </div>

        <p style={{ marginTop: 28 }}>
          <Link className="lnk" href="/before-you-buy">
            Comparing {m.name} against a cheaper line? Run our 17-point audit →
          </Link>
        </p>
      </Spread>
    </>
  );
}
