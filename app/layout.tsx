import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./components/navbar";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Seyi Emmanuel Adeniyi — Full Stack Developer",
  description: "Full Stack Developer specialising in Next.js, Node.js, and scalable web applications. Based in Lagos, Nigeria.",
  keywords: ["Full Stack Developer", "Next.js", "React", "Node.js", "Lagos Nigeria", "Web Developer"],
  openGraph: {
    title: "Seyi Emmanuel Adeniyi — Full Stack Developer",
    description: "I build products that solve real problems and scale gracefully.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" >
      
      <body className="noise-bg antialiased">
          <Navbar />
        {children}
      <Footer/>
      </body>
    </html>
  );
}
