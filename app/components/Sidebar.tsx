"use client";
import { useState, useEffect } from "react";
import { personalInfo } from "../data";

const navItems = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "about", label: "About", icon: "◎" },
  { id: "services", label: "Services", icon: "◈" },
  { id: "projects", label: "Projects", icon: "◉" },
  { id: "experience", label: "Experience", icon: "◆" },
  { id: "contact", label: "Contact", icon: "◇" },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems.map((n) => document.getElementById(n.id));
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= scrollY) {
          setActive(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Mobile header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4 lg:hidden"
        style={{ background: "rgba(242,240,237,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid #E3DED9" }}>
        <button onClick={() => scrollTo("home")} className="font-display font-bold text-lg tracking-tight" style={{ color: "var(--primary)" }}>
          S<span style={{ color: "var(--accent)" }}>.</span>EA
        </button>
        <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5 p-1" aria-label="Menu">
          <span className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} style={{ background: "var(--primary)" }} />
          <span className={`block h-0.5 w-4 transition-all duration-300 ${menuOpen ? "opacity-0 translate-x-2" : ""}`} style={{ background: "var(--primary)" }} />
          <span className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} style={{ background: "var(--primary)" }} />
        </button>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-400 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ background: "rgba(242,240,237,0.97)", backdropFilter: "blur(20px)" }}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, i) => (
            <button key={item.id} onClick={() => scrollTo(item.id)}
              className={`text-2xl font-display font-medium transition-all duration-300 ${active === item.id ? "gradient-text" : ""}`}
              style={{ color: active === item.id ? undefined : "var(--primary)", animationDelay: `${i * 0.05}s` }}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 z-50 flex-col items-center justify-between py-10"
        style={{ width: 72, borderRight: "1px solid var(--border)", background: "rgba(242,240,237,0.85)", backdropFilter: "blur(14px)" }}>
        {/* Logo */}
        <button onClick={() => scrollTo("home")} className="font-display font-bold text-sm leading-none group">
          <span style={{ color: "var(--primary)" }}>S</span>
          <span style={{ color: "var(--accent)" }} className="transition-transform group-hover:rotate-12 inline-block">.</span>
        </button>

        {/* Nav icons */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => scrollTo(item.id)}
              title={item.label}
              className={`relative group flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 text-sm
                ${active === item.id ? "shadow-md" : "hover:bg-white/60"}`}
              style={{ background: active === item.id ? "var(--primary)" : undefined, color: active === item.id ? "var(--bg)" : "var(--secondary)" }}>
              <span className="transition-transform group-hover:scale-110">{item.icon}</span>
              {/* Tooltip */}
              <span className="absolute left-14 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0 pointer-events-none z-10"
                style={{ background: "var(--primary)", color: "var(--bg)" }}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Status indicator */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.5)" }} />
          <span className="text-xs font-mono" style={{ color: "var(--muted)", writingMode: "vertical-rl", transform: "rotate(180deg)", letterSpacing: "0.1em" }}>OPEN</span>
        </div>
      </aside>
    </>
  );
}
