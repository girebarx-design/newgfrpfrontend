import Image from "next/image";
import Link from "next/link";
import { Spread } from "@/components/Spread";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Jsonld, breadcrumb } from "@/components/Jsonld";
import { MACHINES, STATIONS, MATERIALS_NOTE } from "@/content/site";

export const metadata = {
  title: "GFRP & FRP Rebar Machines — CT2, CT4, CT6, CNC Bent & Mesh Lines",
  description:
    "Composite Tech straight, bent, and mesh pultrusion lines in India. Multi-strand configurations (2, 4, 6 bars), diameter range 3–20 mm, connected power, and station architecture.",
  alternates: { canonical: "/machines" },
};

export default function Machines() {
  return (
    <>
      <Jsonld data={breadcrumb([["Home", "/"], ["Machines", "/machines"]])} />
      <Spread
        here="/machines"
        eyebrow="The machines"
        title="Five lines. Pick by monthly tonnage, not sticker price."
        answer="Physical specification and process architecture for each Composite Tech production line. Exact quotations and plant layout drawings come after a quick capacity check."
        img="/img/line-overview.jpg"
        alt="Composite Tech GFRP rebar production line full 3D layout from creel to winder"
        cap="Full straight-bar layout · CT.0419.004"
      >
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
                <h2>
                  <Link href={`/machines/${m.slug}`} style={{ color: "inherit" }}>
                    {m.name}
                  </Link>
                </h2>
                <span className="role">{m.role}</span>
                <p className="blurb">{m.blurb}</p>
                <div className="machLinks">
                  <Link className="lnk" href={`/machines/${m.slug}`}>
                    View full specification →
                  </Link>
                  <Link className="lnk q" href={`/visit?machine=${m.slug}#enquiry`}>
                    Get quote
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

        <div style={{ marginTop: 52 }}>
          <h2 className="grp">Inside the straight-bar line (CT2 / CT4 / CT6)</h2>
          <p style={{ fontSize: 15, color: "var(--dim)", fontWeight: 300, maxWidth: "56ch", marginBottom: 18 }}>
            Nine continuous stages in a single automated row. Dedicated CNC bent and CT1M/CT2M mesh lines run separate station layouts detailed on their own spec pages.
          </p>
          <div className="stations">
            {STATIONS.map(([n, t, d]) => (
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

        <div className="ctaBox" style={{ marginTop: 48 }}>
          <div>
            <span className="k">Compare Configuration</span>
            <h3>Unsure between CT4 and CT6?</h3>
            <p>
              Tell us your target monthly tonnage and local power tariff. We will calculate conversion cost/kg and send floor dimensions.
            </p>
          </div>
          <div className="ctaBtns">
            <TrackedWhatsApp source="machines_page" label="Ask on WhatsApp" />
            <Link className="btnGhost" href="/visit#enquiry">
              Request Quotation Form →
            </Link>
          </div>
        </div>
      </Spread>
    </>
  );
}
