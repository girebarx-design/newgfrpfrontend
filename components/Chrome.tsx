"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DISCLOSURE } from "@/content/site";
import { WHATSAPP_NUMBER, WHATSAPP_TEXT } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const NAV = [
  ["/", "Home"],
  ["/machines", "Machines"],
  ["/start-a-plant", "Start a plant"],
  ["/before-you-buy", "Before you buy"],
  ["/blog", "Blog"],
  ["/visit", "Visit us"],
] as const;

export function Nav({ here }: { here?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [here]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

  return (
    <>
      <div className="rail" aria-hidden="true" />
      <header className="topbar">
        <div className="topbarInner">
          <Link href="/" className="mark">
            GFRP<i>INDIA</i>
          </Link>

          <nav className="menuDesk" aria-label="Main">
            {NAV.map(([href, label]) => (
              <Link key={href} href={href} aria-current={here === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="topbarActions">
            <a
              className="hdrQuote"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "header_cta" })}
            >
              WhatsApp Quote
            </a>

            <button
              type="button"
              className="menuBtn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav-drawer"
          className={`menuMob ${menuOpen ? "is-open" : ""}`}
          aria-label="Mobile Navigation"
          hidden={!menuOpen}
        >
          {NAV.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={here === href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            className="mobWa"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("whatsapp_click", { source: "mobile_menu" });
              setMenuOpen(false);
            }}
          >
            WhatsApp: +91 95300 13034 →
          </a>
        </nav>
      </header>
    </>
  );
}

export function Foot() {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
  return (
    <>
      <footer className="foot">
        <span className="ar" style={{ fontVariationSettings: "'wdth' 120,'wght' 700", fontSize: 18 }}>
          GFRP<i style={{ fontStyle: "normal", color: "var(--o)" }}>INDIA</i>
        </span>
        <p style={{ fontSize: 13.5, color: "var(--dim)", fontWeight: 300, maxWidth: "88ch" }}>
          {DISCLOSURE}
        </p>
        <div className="ln">
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            onClick={() => trackEvent("phone_click", { source: "footer" })}
          >
            Call +91 95300 13034
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
          >
            WhatsApp Enquiry
          </a>
          <a href="mailto:partner@gfrpindia.com">partner@gfrpindia.com</a>
          <Link href="/machines">Machines</Link>
          <Link href="/before-you-buy">17-Point Audit</Link>
          <Link href="/visit">Visit Pithampur</Link>
          <a href="https://composite-tech.com" target="_blank" rel="noopener noreferrer">
            Composite Tech
          </a>
          <a href="https://www.youtube.com/@compositetechrebar66" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href="https://rebarx.in" target="_blank" rel="noopener noreferrer">
            rebarx.in
          </a>
        </div>
      </footer>

      <a
        className="floatWa"
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message GFRP India on WhatsApp for machine quotation"
        onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 3.5 17.2L2 22l4.9-1.5A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .9.9-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
          <path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1s-.8 1-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.2-.2-.2-.5-.4z" />
        </svg>
        <span>WhatsApp Quote</span>
      </a>
    </>
  );
}
