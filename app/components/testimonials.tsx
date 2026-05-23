"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "Emmanuel built a scalable marketplace platform for us with real-time messaging, AI-powered features, and a polished user experience. His technical depth and product thinking were exceptional.",
    author: "Daniel Okafor",
    role: "Founder, BuyAm",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    quote:
      "From frontend architecture to backend systems, Emmanuel consistently delivered clean, maintainable solutions. He approaches development with both engineering precision and business awareness.",
    author: "Sophia Williams",
    role: "Product Manager, NovaTech",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Emmanuel helped us modernize our platform with Next.js and real-time features that significantly improved user engagement and performance across the application.",
    author: "Michael Adeyemi",
    role: "Engineering Lead, PixelForge",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Beyond writing excellent code, Emmanuel understands how to build products users genuinely enjoy. His attention to UI, scalability, and performance made a huge difference to our project.",
    author: "Esther Carter",
    role: "Creative Director, VisionLabs",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActiveIdx(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-16 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
        w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="text-secondary-foreground 
            text-sm font-medium tracking-wider 
            uppercase animate-fade-in"
          >
            Testimonials
          </span>

          <h2
            className="text-4xl md:text-5xl 
            font-bold mt-4 mb-6 animate-fade-in 
            animation-delay-100 text-secondary-foreground"
          >
            Trusted by founders,
            <span
              className="font-serif italic 
              font-normal text-white"
            >
              {" "}
              teams & growing brands.
            </span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div
              key={activeIdx}
              className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200 transition-all duration-500"
            >
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>

              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-10 pt-4 text-foreground">
                &#34;{testimonials[activeIdx].quote}&#34;
              </blockquote>

              <div className="flex items-center gap-4">
                <Image
                  src={testimonials[activeIdx].avatar}
                  alt={testimonials[activeIdx].author}
                  width={104}
                  height={104}
                  
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20"
                />

                <div>
                  <div className="font-semibold text-lg">
                    {testimonials[activeIdx].author}
                  </div>

                  <div className="text-sm text-muted-foreground">
                    {testimonials[activeIdx].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? "w-10 bg-primary"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};