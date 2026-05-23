import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6" style={{ background: "var(--bg)" }}>
      <p className="text-xs font-mono mb-4 tracking-widest" style={{ color: "var(--accent)" }}>404</p>
      <h1 className="font-display font-bold text-5xl mb-4" style={{ color: "var(--primary)" }}>Page Not Found</h1>
      <p className="mb-8 text-base" style={{ color: "var(--secondary)" }}>The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all hover:-translate-y-0.5"
        style={{ background: "var(--primary)", color: "var(--bg)" }}>
        ← Back Home
      </Link>
    </div>
  );
}
