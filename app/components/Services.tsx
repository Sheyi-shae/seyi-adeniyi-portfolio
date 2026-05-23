"use client";
import { useEffect, useRef } from "react";
import { services } from "../data";

const iconMap: Record<string, string> = {
  Layout: "⬡", Zap: "⚡", Database: "◈", Paintbrush: "✦", Gauge: "◎", MessageSquare: "◇",
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")); });
    }, { threshold: 0.06 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} style={{ padding: "7rem 4rem", position: "relative", overflow: "hidden" }}>
      <style>{`
        [data-reveal]{opacity:0;transform:translateY(26px);transition:opacity .75s cubic-bezier(.16,1,.3,1),transform .75s cubic-bezier(.16,1,.3,1);}
        [data-reveal].in{opacity:1;transform:translateY(0);}
        [data-reveal][data-d="1"]{transition-delay:.1s;}[data-reveal][data-d="2"]{transition-delay:.2s;}
        [data-reveal][data-d="3"]{transition-delay:.3s;}[data-reveal][data-d="4"]{transition-delay:.4s;}
        [data-reveal][data-d="5"]{transition-delay:.5s;}
        .svc-lt:hover{transform:translateY(-4px)!important;box-shadow:0 12px 38px rgba(18,18,18,.10)!important;}
        .svc-lt:hover .svc-arr,.svc-dk:hover .svc-arr{opacity:1!important;transform:translateX(0)!important;}
      `}</style>
      <div className="absolute pointer-events-none" style={{ top: 0, left: "50%", transform: "translateX(-50%)", width: 700, height: 360, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(193,90,43,.05) 0%,transparent 70%)" }} />
      <div className="relative z-10" style={{ maxWidth: 1100 }}>
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <div data-reveal className="flex items-center gap-3 mb-3">
              <span className="font-mono tracking-widest" style={{ fontSize: ".68rem", color: "var(--accent)" }}>03. SERVICES</span>
              <div style={{ height: 1, width: 36, background: "var(--accent)", opacity: .4 }} />
            </div>
            <h2 data-reveal data-d="1" className="font-display font-bold leading-tight" style={{ fontSize: "clamp(1.9rem,3.5vw,2.8rem)", color: "var(--primary)" }}>
              What I Bring<br /><em style={{ fontStyle: "normal", color: "var(--accent)" }}>to Your Project</em>
            </h2>
          </div>
          <p data-reveal data-d="2" className="leading-relaxed" style={{ maxWidth: 300, fontSize: ".85rem", color: "var(--secondary)" }}>
            End-to-end services covering every layer of the stack — built to last, designed to delight.
          </p>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {services.map((svc, i) => (
            <div key={svc.id} data-reveal className={`${svc.highlight ? "svc-dk" : "svc-lt"} cursor-default`}
              style={{
                padding: 26, borderRadius: 22, transition: "all .32s ease",
                background: svc.highlight ? "var(--primary)" : "white",
                border: `1px solid ${svc.highlight ? "var(--primary)" : "var(--border)"}`,
                boxShadow: svc.highlight ? "0 8px 36px rgba(18,18,18,.16)" : "0 2px 14px rgba(18,18,18,.04)",
                transitionDelay: `${i * .07}s`,
              }}>
              <div className="flex items-start justify-between mb-5">
                <span style={{ fontSize: "1.8rem", lineHeight: 1 }}>{iconMap[svc.icon]}</span>
                <span className="font-mono" style={{ fontSize: ".68rem", color: svc.highlight ? "rgba(242,240,237,.3)" : "var(--muted)" }}>{svc.id}</span>
              </div>
              <h3 className="font-display font-semibold leading-tight mb-2" style={{ fontSize: "1.12rem", color: svc.highlight ? "var(--bg)" : "var(--primary)" }}>{svc.title}</h3>
              <p className="leading-relaxed" style={{ fontSize: ".78rem", lineHeight: 1.72, color: svc.highlight ? "rgba(242,240,237,.58)" : "var(--secondary)" }}>{svc.description}</p>
              <div className="svc-arr flex items-center gap-2 mt-4 font-medium" style={{ fontSize: ".78rem", opacity: 0, transform: "translateX(-5px)", transition: "all .28s", color: svc.highlight ? "var(--bg)" : "var(--accent)" }}>
                Explore →
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div data-reveal className="flex items-center justify-between flex-wrap gap-5 mt-8"
          style={{ padding: "26px 30px", borderRadius: 22, background: "var(--accent-light)", border: "1px solid #E8C4AD" }}>
          <div>
            <h4 className="font-display font-semibold mb-1" style={{ fontSize: "1.1rem", color: "var(--primary)" }}>Need something custom?</h4>
            <p style={{ fontSize: ".8rem", color: "var(--secondary)" }}>Let&apos;s talk about your specific requirements.</p>
          </div>
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            style={{ padding: "12px 24px", borderRadius: 14, background: "var(--primary)", color: "var(--bg)", border: "none", cursor: "pointer", fontSize: ".85rem" }}>
            Start a Conversation <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
