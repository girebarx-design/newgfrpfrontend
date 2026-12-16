"use client";
import { useEffect, useId, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import TrackedWhatsApp from "@/components/TrackedWhatsApp";

const PURPOSE = [
  ["info", "Gathering information"],
  ["comparing", "Comparing machines now"],
  ["decided", "Decided, need a quotation"],
] as const;

export default function EnquiryForm({
  source = "visit",
  defaultNote = "",
}: {
  source?: string;
  defaultNote?: string;
}) {
  const uid = useId();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [purpose, setPurpose] = useState<string>("comparing");
  const [note, setNote] = useState(defaultNote);
  const [error, setError] = useState("");

  useEffect(() => {
    if (defaultNote) return;
    const param = new URLSearchParams(window.location.search).get("machine");
    if (param) setNote(`Interested in Composite Tech ${param.toUpperCase()} line.`);
  }, [defaultNote]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          phone: f.get("phone"),
          email: f.get("email"),
          business: f.get("business"),
          purpose,
          message: f.get("message"),
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not send");
      setState("sent");
      trackEvent("generate_lead", { source, stage: purpose });
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Could not send");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-done" role="status" aria-live="polite">
        <strong>Enquiry received.</strong>
        <span>
          We usually respond on WhatsApp within two business hours with line layouts and Pithampur trial slots. Need immediate answers?
        </span>
        <div style={{ marginTop: 12 }}>
          <TrackedWhatsApp source={`${source}_done`} label="Open WhatsApp directly" />
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} aria-label="GFRP machinery enquiry form">
      <div className="formField">
        <label htmlFor={`${uid}-name`}>Your name *</label>
        <input id={`${uid}-name`} name="name" required autoComplete="name" enterKeyHint="next" />
      </div>

      <div className="formField">
        <label htmlFor={`${uid}-phone`}>Mobile / WhatsApp number *</label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          placeholder="+91 98..."
        />
      </div>

      <div className="formField">
        <label htmlFor={`${uid}-email`}>Email *</label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
        />
      </div>

      <div className="formField">
        <label htmlFor={`${uid}-business`}>Current business & city *</label>
        <input
          id={`${uid}-business`}
          name="business"
          required
          enterKeyHint="next"
          placeholder="Steel trading, construction, precast, new venture"
        />
      </div>

      <fieldset>
        <legend>Where are you in the decision</legend>
        <div className="pills">
          {PURPOSE.map(([v, l]) => (
            <button
              type="button"
              key={v}
              onClick={() => setPurpose(v)}
              aria-pressed={purpose === v}
              className={purpose === v ? "on" : ""}
            >
              {l}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="formField">
        <label htmlFor={`${uid}-msg`}>Preferred model or target monthly tonnes (optional)</label>
        <textarea
          id={`${uid}-msg`}
          name="message"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. CT4 or CT6 line, 40 T/month"
        />
      </div>

      <button className="submit" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request Machine Details"}
      </button>

      {state === "error" ? (
        <p className="form-err" role="alert" aria-live="polite">
          {error}. Use the WhatsApp button instead so nothing waits.
        </p>
      ) : null}
    </form>
  );
}
