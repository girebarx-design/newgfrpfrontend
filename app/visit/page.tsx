import { Nav, Foot } from "@/components/Chrome";
import { Jsonld, organisation, breadcrumb } from "@/components/Jsonld";
import { VISIT, CT_CONTACT, OUR_ADDRESS, OUR_COORDS } from "@/content/site";
import EnquiryForm from "@/components/EnquiryForm";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";

export const metadata = {
  title: "Visit the GFRP Rebar Plant in Pithampur, India",
  description:
    "Watch four hours of continuous GFRP & FRP rebar production at Pithampur, Madhya Pradesh. Bring a stopwatch and a weighing scale to inspect the line mid-run.",
  alternates: { canonical: "/visit" },
};

export default function Visit() {
  return (
    <>
      <Jsonld data={organisation} />
      <Jsonld data={breadcrumb([["Home", "/"], ["Visit us", "/visit"]])} />
      <Nav here="/visit" />
      <main>
        <section className="sp visitHero">
          <div>
            <span className="k">Visit Pithampur</span>
            <h1>Come and stand next to it.</h1>
            <p className="ans">
              Four hours of continuous production on commercial diameters. Bring a stopwatch, caliper, and weighing scale instead of taking our word for it.
            </p>
            <TrackedWhatsApp source="visit_hero" label="Message us on WhatsApp" />
          </div>

          <div className="formCard" id="enquiry">
            <span className="k">Request machine quotation &amp; trial slot</span>
            <p style={{ fontSize: 14, color: "var(--dim)", fontWeight: 300, marginTop: 8 }}>
              Five fields. Enough for us to reply with floor layouts, kVA sizing, and Pithampur trial availability instead of a generic brochure.
            </p>
            <EnquiryForm source="visit" />
          </div>
        </section>

        <div className="body">
          <div className="lst">
            {VISIT.map(([lab, t, d]) => (
              <div key={t} style={{ display: "contents" }}>
                <span className="sec">{lab}</span>
                <div className="itm"><strong>{t}</strong><span>{d}</span></div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 46, maxWidth: "64rem" }}>
            <h2 className="grp">Where we are</h2>
            <div className="visitPlace">
              <div className="visitMap">
                <iframe
                  src={`https://www.google.com/maps?q=${OUR_COORDS.lat},${OUR_COORDS.lng}&output=embed`}
                  title="GFRP India plant location, Pithampur"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div>
                <address className="addr" style={{ fontStyle: "normal" }}>
                  {OUR_ADDRESS.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}
                </address>
                <a
                  className="lnk"
                  style={{ marginTop: 14 }}
                  href={`https://www.google.com/maps/dir/?api=1&destination=${OUR_COORDS.lat},${OUR_COORDS.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions →
                </a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 46, maxWidth: "44rem" }}>
            <h2 className="grp">Don’t take our word for it. Ring the factory.</h2>
            <p style={{ fontSize: 15, color: "var(--dim)", fontWeight: 300, marginBottom: 18 }}>
              Composite-Tech build the equipment in Moldova and answer direct calls. Ask them whatever you would ask us, including what they think of our setup in Pithampur.
            </p>
            <div className="specs">
              {CT_CONTACT.map(([l, v]) => (
                <div className="spec" key={l}><b style={{ fontSize: 13.5 }}>{v}</b><span>{l}</span></div>
              ))}
            </div>
            <p style={{ fontSize: 12.5, color: "#6C7079", fontWeight: 300, marginTop: 10 }}>
              Published by Composite-Tech at composite-tech.com/contacts
            </p>
          </div>
        </div>
      </main>
      <Foot />
    </>
  );
}
