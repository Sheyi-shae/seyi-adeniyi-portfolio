import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import SectionReveal from "./section-reveal";

const highlights = [
  {
    icon: Code2,
    title: "Scalable Architecture",
    description:
      "Building maintainable full-stack systems with clean architecture, reusable components, and production-ready codebases.",
  },
  {
    icon: Rocket,
    title: "High Performance",
    description:
      "Creating fast, optimized applications with smooth user experiences, efficient rendering, and real-time capabilities.",
  },
  {
    icon: Users,
    title: "Product-Focused Development",
    description:
      "Transforming business ideas into intuitive digital products that balance functionality, usability, and scalability.",
  },
  {
    icon: Lightbulb,
    title: "Modern Innovation",
    description:
      "Leveraging modern technologies, AI integrations, and evolving best practices to build forward-thinking solutions.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <SectionReveal>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
  <p>
    I’m a full-stack developer passionate about building modern web
    applications that combine performance, scalability, and exceptional user
    experience. My journey started with curiosity about how digital products
    work, and it evolved into creating production-ready platforms used to solve
    real-world problems.
  </p>

  <p>
    I specialize in React, Next.js, Node.js, TypeScript, Prisma, PostgreSQL,
    MongoDB, and real-time technologies — building everything from SaaS
    platforms and AI-powered marketplaces to learning management systems and
    enterprise-grade dashboards.
  </p>

  <p>
    Beyond writing code, I focus on system design, clean architecture, and
    creating products that are both developer-friendly and user-centered. I’m
    constantly exploring new technologies, improving workflows, and pushing the
    boundaries of what modern web applications can achieve.
  </p>
</div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
             <p className="text-lg font-medium italic text-foreground">
  "I build digital products that go beyond aesthetics — scalable platforms
  engineered for performance, real-world impact, and seamless user
  experiences."
</p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </SectionReveal>
    </section>
  );
};
