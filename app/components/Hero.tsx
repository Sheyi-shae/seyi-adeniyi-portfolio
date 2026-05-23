import { Button } from "./buttons/Button";
import {
  ArrowRight,
  ChevronDown,

  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "./buttons/AnimatedBorderButton";
import { SocialIcon } from "react-social-icons";
import Image from "next/image";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
 
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Docker",
  
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  
  "Git",
  "GitHub Actions",
];

 const socialLinks = [
  { icon: <SocialIcon network="github" url="https://github.com/Sheyi-shae" bgColor="#181717" />, href: "#", label: "GitHub" },
  { icon: <SocialIcon network="linkedin" url="https://www.linkedin.com/in/seyi-adeniyi-26179b37b" bgColor="#0077b5" />, href: "#", label: "LinkedIn" },
  { icon: <SocialIcon network="twitter" url="https://facebook.com" bgColor="#ff5a01" />, href: "#", label: "Twitter" },
   { icon: <SocialIcon network="whatsapp" url="https://wa.me/234814299505" bgColor="#25d366" />, href: "#", label: "WhatsApp" },
];
export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32  relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
          

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold  animate-fade-in animation-delay-100">
                Crafting <span className="text-primary glow-text">digital</span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground text-justify animate-fade-in animation-delay-200">
               Hi, I’m Seyi Emmanuel — a full-stack software developer focused on building scalable, high-performance digital products with React, Next.js, Node.js, TypeScript, and modern backend technologies. I create fast, responsive, and user-centered web applications with clean architecture, real-time capabilities, and production-ready systems.

              </p>
            </div>

            {/* CTAs */}
            <div className="flex w-full flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="default"  className="flex px-10 items-center gap-2">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton>
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {socialLinks.map((social, idx) => (
                <span
                  key={idx}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {social.icon}
                </span>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relatice animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <Image
                  src="/hero-bgg.png"
                  width={800}
                  height={1000}
                  alt="Seyi Emmanuel"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
         
        <div className="mt-20 animate-fade-in animation-delay-600">
        

          <div className="absolute bottom-0 left-0 right-0 overflow-hidden backdrop-blur-3xl rounded-2xl bg-primary"
        style={{ backdropFilter: "blur(30px)", padding: "11px 0" }}>
        <div className="flex whitespace-nowrap animate-marquee">
          {[...skills, ...skills, ...skills, ...skills].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2 font-mono text-xs"
              style={{ color: "var(--muted)", margin: "0 18px" }}>
              <span style={{ color: "var(--accent)", opacity: 0.45 }}>✦</span>{t}
            </span>
          ))}
        </div>
      </div>
        </div>
      </div>

    
        <style>{`
        @keyframes scrollPulse{0%{top:-10%;opacity:0}50%{opacity:1}100%{top:110%;opacity:0}}
        @keyframes spin-slow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .animate-spin-slow{animation:spin-slow 18s linear infinite;}
        .animate-float{animation:float 5.5s ease-in-out infinite;}
        .animate-fadeUp{animation:fadeUp .7s ease both;}
        .animate-marquee{animation:marquee 32s linear infinite;}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-11px)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .gradient-text{background:linear-gradient(130deg,var(--accent) 0%,#E8822A 50%,var(--accent) 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3.5s linear infinite;}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        .cursor-blink{animation:blink 1.1s step-end infinite;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
      `}</style>
    </section>
  );
};
