import Link from "next/link";
import { Spread } from "@/components/Spread";
import PaybackCalculator from "@/components/PaybackCalculator";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";
import { Jsonld, breadcrumb } from "@/components/Jsonld";
import { START, DRIVERS } from "@/content/site";

export const metadata = {
  title: "How to Start a GFRP & FRP Rebar Manufacturing Plant in India",
  description:
    "What a GFRP rebar plant actually needs: shed layout, HT power connection, raw materials, testing lab setup, and conversion cost arithmetic for setting up a production line in India.",
  alternates: { canonical: "/start-a-plant" },
};

export default function Start() {
  return (
    <>
      <Jsonld data={breadcrumb([["Home", "/"], ["Start a plant", "/start-a-plant"]])} />
      <Spread
        here="/start-a-plant"
        eyebrow="Start a plant"
        title="This business is not for everyone."
        answer="A 32-metre clear shed, 60–80 kVA three-phase power, an in-house QC lab, and 14–18 months before the plant pays for itself. If one piece is missing, plan it first."
        img="/img/finished-coils.jpg"
        alt="Finished structural GFRP rebar coils stacked at the Pithampur plant"
        cap="Finished coils · Pithampur"
        portrait
      >
        <div className="lst">
          {START.map(([t, d], i) => (
            <div key={t} style={{ display: "contents" }}>
              <span className="sec">{String(i + 1).padStart(2, "0")}</span>
              <div className="itm"><strong>{t}</strong><span>{d}</span></div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 46, maxWidth: "46rem" }}>
          <h2 className="grp">Six numbers decide your cost of production.</h2>
          <p style={{ fontSize: 15.5, color: "var(--dim)", fontWeight: 300, marginBottom: 24 }}>
            Sticker price on a machine quote is only ~10% of total plant capital. Run this operational checklist on every line you inspect.
          </p>
          <div className="lst">
            {DRIVERS.map(([t, d], i) => (
              <div key={t} style={{ display: "contents" }}>
                <span className="sec">{String(i + 1).padStart(2, "0")}</span>
                <div className="itm"><strong>{t}</strong><span>{d}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 52 }}>
          <PaybackCalculator />
        </div>

        <div className="ctaBox" style={{ marginTop: 46 }}>
          <div>
            <span className="k">Project Feasibility</span>
            <h3>Need shed drawings, HT kVA breakdown &amp; machine quote?</h3>
            <p>
              Talk to our operating team running CT6 commercially in Pithampur. Get realistic capex and utility schedules before leasing your shed.
            </p>
          </div>
          <div className="ctaBtns">
            <TrackedWhatsApp source="start_a_plant" label="Discuss Plant Setup on WhatsApp" />
            <Link className="btnGhost" href="/visit#enquiry">
              Send Project Details →
            </Link>
          </div>
        </div>
      </Spread>
    </>
  );
}
