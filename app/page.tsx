import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Testimonials } from "./components/testimonials";

export default function Home() {
  return (
    // <>
    //   <CursorGlow />
    //   <Sidebar />
    //   <main className="lg:ml-[72px]">
    //     <Hero />
    //     <div className="section-divider" />
    //     <About />
    //     <div className="section-divider" />
    //     <Services />
    //     <div className="section-divider" />
    //     <Projects />
    //     <div className="section-divider" />
    //     <Experience />
    //     <div className="section-divider" />
    //     <Contact />
    //     <Footer />
    //   </main>
    // </>
     <div className="min-h-screen overflow-x-hidden">
    
      <Hero/>
      <About />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact/>
    </div>
    
    
  );
}
