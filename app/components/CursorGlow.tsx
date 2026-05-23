"use client";
import { useEffect, useRef } from "react";
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf: number;
    let mx = 0, my = 0, cx = 0, cy = 0;
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", move);
    const animate = () => {
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      if (glowRef.current) { glowRef.current.style.left = cx + "px"; glowRef.current.style.top = cy + "px"; }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={glowRef} className="fixed pointer-events-none z-0 hidden lg:block"
      style={{ width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(193,90,43,0.07) 0%, rgba(193,90,43,0.02) 40%, transparent 70%)", transform: "translate(-50%, -50%)" }} />
  );
}
