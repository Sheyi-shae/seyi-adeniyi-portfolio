import { ArrowUpRight, } from "lucide-react";
import { SocialIcon } from "react-social-icons";
import { AnimatedBorderButton } from "./buttons/AnimatedBorderButton";
import SectionReveal from "./section-reveal";
import Link from "next/link";
const projects = [
  {
    title: "BuyAm — AI-Powered Marketplace",
    description:
      "A modern AI-powered marketplace platform focused on smarter buyer decisions, secure transactions, and real-time communication. Features AI-assisted vendor verification, intelligent product insights, live messaging, authentication, and integrated payment processing.",
    image: "/projects/buyam.png",
    tags: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "WebSocket",
      "Paystack",
      "AI",
    ],
    link: "https://buyam.vercel.app",
    github: "https://github.com/Sheyi-shae/buyam_backend",
    publicUrl:true
  },

  {
    title: "JobSphere — Multi-Tenant Job Board SaaS",
    description:
      "A scalable multi-tenant SaaS platform for job listings, employer management, and recruitment workflows. Built with tenant-based architecture, recurring billing, authentication flows, and AI-powered resume scoring capabilities.",
    image: "/projects/job.png",
    tags: [
      "Next.js",
      "Node.js",
      "Prisma",
      "MongoDB",
      "Stripe",
      "JWT",
      "SaaS",
      "Multi-Tenant",
    ],
    link: "https://jobshpere-frontend-dse6.vercel.app/",
    github: "https://github.com/Sheyi-shae/jobsphere_backend",
    publicUrl:true
  },



  {
    title: "E-Learning Platform (Mini LMS)",
    description:
      "A modern learning management system supporting course enrollment, authentication, lesson tracking, media uploads, recommendation systems, and interactive student learning experiences.",
    image: "/projects/project4.png",
    tags: [
      "Next.js",
      "Node.js",
      "Prisma",
      "MongoDB",
      "Cloudinary",
      "JWT",
      "LMS",
    ],
    link: "https://lms-frontend-zeta-fawn.vercel.app/",
    github: "https://github.com/Sheyi-shae/Lms-backend",
  },

   {
    title: "Hidrauta",
    description:
      "Website for Hidrauta, a company specializing in crane and construction machinery hydraulics and electronics in Klaipėda and Western Lithuania.",
    image: "/projects/hidrauta.png",
    tags: [
      "Next.js",
      
      "Cloudinary",
      "Tailwind CSS",
    ],
    link: "https://hidrauta.lt/",
     github: "#",
    publicUrl:false
  },
    {
    title: "Eziukai",
    description:
      "Website for Eziukai, a company specializing in Lightning protection systems installation in Klaipėda and Western Lithuania.",
    image: "/projects/eziukai.png",
    tags: [
      "Next.js",
      "resend",
      "nodemailer",
      "API",
      "Cloudinary",
     
    ],
    link: "https://eziukai.lt/",
      github: "#",
    publicUrl:false
  },
     {
    title: "Rotomskis.com",
    description:
      "A modern personal portfolio website for Augustinas Rotomskis, a Global Strategic Integrator in Lithuania. Showcasing his work, insights, and impact across the tech industry.",
    image: "/projects/rotomskis.png",
    tags: [
      "Html",
      "Css",
      "JavaScript",
      
      "Tailwind CSS",
    ],
    link: "https://rotomskis.com/",
    github: "#",
    publicUrl:false
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-16 relative overflow-hidden">
      {/* Bg glows */}
      <SectionReveal>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link 
                  target="_blank"
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                 {project.publicUrl && (
                  <span
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <SocialIcon url={project.github}  />
                  </span>
                 )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
        </div>
      </SectionReveal>
    </section>
  );
};
