"use client";
import { useId, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";

/**
 * Interactive conversion-cost & capex recovery simulator.
 * Models Composite Tech multi-strand conversion cost in the ₹5–₹10/kg band
 * (overhead + power + minimal startup waste) vs low-throughput 1–2 strand lines.
 */
export default function PaybackCalculator() {
  const uid = useId();
  const [tons, setTons] = useState(40);
  const [tariff, setTariff] = useState(9);

  const kgs = tons * 1000;
  const ctFixedMonthly = 185000; // Shed rent, base crew & demand allocated across commercial shift schedule
  const cheapFixedMonthly = 210000;

  // Budget 1-2 strand line (~18-24 kg/hr ceiling; effectively stalls around 16-18 T/mo)
  const cheapEffectiveKgs = Math.min(kgs, 17000);
  const cheapFixedPerKg = cheapFixedMonthly / cheapEffectiveKgs;
  const cheapPowerPerKg = 0.85 * tariff;
  const cheapScrapPenalty = 6.5;
  const cheapConversion = cheapFixedPerKg + cheapPowerPerKg + cheapScrapPenalty;

  // Composite Tech 4 to 6 strand line (₹5–₹10/kg real plant conversion band)
  const ctFixedPerKg = ctFixedMonthly / kgs;
  const ctPowerPerKg = 0.2 * tariff;
  const ctScrapPenalty = 0.8;
  const ctConversion = Math.max(5.0, Math.min(10.0, ctFixedPerKg + ctPowerPerKg + ctScrapPenalty));

  const diffPerKg = Math.max(10, cheapConversion - ctConversion);
  const monthlyGap = Math.round(diffPerKg * kgs);
  const capexGap = 2500000; // Representative ₹25L initial quote difference
  const paybackMonths = Math.max(1, capexGap / monthlyGap);
  const paybackDays = Math.round(paybackMonths * 26);

  const waMessage = `Hi, I ran the GFRP plant cost calculator for ${tons} tonnes/month at ₹${tariff}/unit (CT conversion est. ₹${ctConversion.toFixed(1)}/kg vs ₹${cheapConversion.toFixed(1)}/kg on a low-output line). Please send CT4 / CT6 details and Pithampur trial slots.`;

  function onSliderChange(kind: "tons" | "tariff", value: number) {
    if (kind === "tons") setTons(value);
    else setTariff(value);
    trackEvent("calculator_interact", { [kind]: value });
  }

  return (
    <div className="calcBox">
      <div className="calcControls">
        <span className="k">Plant Conversion Cost Simulator</span>
        <h3 className="calcTitle">Calculate how fast a multi-strand line pays back the 2x price</h3>
        <p className="calcLead">
          Glass roving and structural epoxy cost every plant owner roughly the same ₹104–₹108/kg. On a 4 or 6 strand Composite Tech line, total conversion cost runs between ₹5 and ₹10 per kg.
        </p>

        <div className="sliderGroup">
          <div className="sliderLabel">
            <label htmlFor={`${uid}-tons`}>Target Monthly Production</label>
            <b>{tons} Tonnes / mo</b>
          </div>
          <input
            id={`${uid}-tons`}
            type="range"
            min={25}
            max={80}
            step={5}
            value={tons}
            aria-valuetext={`${tons} tonnes per month`}
            onChange={(e) => onSliderChange("tons", Number(e.target.value))}
          />
          <div className="sliderScale">
            <span>25 T (Single shift)</span>
            <span>45 T (CT4)</span>
            <span>80 T (CT6 2-shift)</span>
          </div>
        </div>

        <div className="sliderGroup">
          <div className="sliderLabel">
            <label htmlFor={`${uid}-tariff`}>Industrial HT Power Tariff</label>
            <b>₹{tariff.toFixed(1)} / kWh</b>
          </div>
          <input
            id={`${uid}-tariff`}
            type="range"
            min={6.5}
            max={12}
            step={0.5}
            value={tariff}
            aria-valuetext={`₹${tariff.toFixed(1)} per unit`}
            onChange={(e) => onSliderChange("tariff", Number(e.target.value))}
          />
          <div className="sliderScale">
            <span>₹6.5/unit</span>
            <span>₹9.0/unit (India avg)</span>
            <span>₹12.0/unit</span>
          </div>
        </div>

        <p className="calcNote">
          Operating model: multi-strand CT line maintains ₹5–₹10/kg conversion across commercial tonnage vs low-output 1–2 strand machines capped near ~17 T/mo with higher kWh/kg and startup scrap.
        </p>
      </div>

      <div className="calcResults" aria-live="polite">
        <div>
          <div className="resGrid">
            <div className="resItem">
              <span className="resLab">Budget 1–2 strand conversion</span>
              <b className="resVal warn">₹{cheapConversion.toFixed(1)} / kg</b>
            </div>
            <div className="resItem">
              <span className="resLab">Composite Tech conversion</span>
              <b className="resVal good">₹{ctConversion.toFixed(1)} / kg</b>
            </div>
          </div>

          <div className="resHighlight">
            <span className="resLab">Operating cost advantage per month</span>
            <b className="resBig">₹{monthlyGap.toLocaleString("en-IN")} / mo</b>
            <span className="resSub">Saves ₹{diffPerKg.toFixed(2)} on every kilogram produced</span>
          </div>

          <div className="paybackBanner">
            Payback on a ₹25 lakh capex difference: <strong>~{paybackDays} operating days</strong> ({paybackMonths.toFixed(1)} months)
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <TrackedWhatsApp
            source="calculator"
            label={`Get CT4/CT6 Quote for ${tons} T/mo`}
            message={waMessage}
            className="wa calcWa"
          />
        </div>
      </div>
    </div>
  );
}
