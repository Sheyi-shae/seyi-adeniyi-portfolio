import SectionReveal from "./section-reveal";

const experiences = [
  {
    period: "2025 — Present",
    role: "Full-Stack Developer",
    company: "BuyAm",
    description:
      "Building an AI-powered marketplace platform focused on smarter buyer decisions, secure transactions, and real-time communication. Developed scalable backend systems, AI-assisted workflows, payment integrations, authentication, and real-time messaging infrastructure.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "WebSocket",
      "Paystack",
      "AI",
    ],
    current: true,
  },

  {
    period: "2023 — Present",
    role: "Freelance Full-Stack Developer",
    company: "Independent",
    description:
      "Designing and developing modern web applications for startups, businesses, and personal brands. Delivering scalable frontend architectures, backend APIs, authentication systems, dashboards, and responsive user experiences.",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "TailwindCSS",
      "Prisma",
    ],
    current: true,
  },

  {
    period: "2022 — 2023",
    role: "Frontend & Backend Engineer",
    company: "Personal SaaS & LMS Projects",
    description:
      "Developed scalable SaaS products and learning management systems with authentication, media uploads, course workflows, recommendation systems, and modern admin dashboards while focusing on clean architecture and maintainability.",
    technologies: [
      "Next.js",
      "Node.js",
      "JWT",
      "Cloudinary",
      "MongoDB",
      "Prisma",
      "REST APIs",
    ],
    current: false,
  },

  {
    period: "2021 — 2023",
    role: "Web Developer & IT Support Engineer",
    company: "Independent / Contract",
    description:
      "Provided technical support, troubleshooting, and web development solutions for businesses and clients. Managed deployments, system configurations, website maintenance, and user support while improving digital workflows.",
    technologies: [
      "JavaScript",
      "React",
      "Node.js",
      "MySQL",
      "Networking",
      "IT Support",
      "System Administration",
    ],
    current: false,
  },
];
export const Experience = () => {
  return (
    <section id="experience" className="py-16 relative overflow-hidden">
      <SectionReveal>
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience that{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              speaks volumes.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200"
          >
            A timeline of my professional growth, from curious beginner to
            senior engineer leading teams and building products at scale.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </SectionReveal>
    </section>
  );
};
