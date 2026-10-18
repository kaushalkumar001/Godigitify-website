"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";

export interface StepItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProcessStepsProps {
  title: string;
  badge?: string;
  steps: StepItem[];
}

const STOCK_IMAGES = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
];

export default function ProcessSteps({ title, badge = "Services Framework", steps = [] }: ProcessStepsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="w-full py-20 sm:py-28 px-6 sm:px-12 lg:px-20 xl:px-28 bg-white font-sans overflow-hidden">
      <div className="max-w-[1360px] mx-auto relative" ref={containerRef}>
        
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-gray-200 text-[13px] font-medium text-gray-800 shadow-sm mb-6">
            <span>{badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-neutral-950 leading-[1.15]">
            {title}
            <br />
            <span className="text-[#47216B] font-serif italic">Services We Provide.</span>
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Background Vertical Line */}
          <div className="absolute left-[15px] sm:left-[23px] top-[10px] bottom-0 w-[2px] bg-gray-200 hidden md:block z-0"></div>
          
          {/* Animated Scroll Line (Left Side Slider) */}
          <motion.div 
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-[15px] sm:left-[23px] top-[10px] bottom-0 w-[2px] bg-[#47216B] hidden md:block z-10"
          ></motion.div>

          <div className="flex flex-col gap-12 lg:gap-16">
            {steps.map((step, idx) => {
              // We'll split the description into sentences to mock the bullet points from the image design
              const sentences = step.description
                .split(/(?<=\.)\s+/)
                .filter(s => s.length > 10);
              
              const mainDesc = sentences[0] || step.description;
              const bullets = sentences.slice(1);
              const imageSrc = STOCK_IMAGES[idx % STOCK_IMAGES.length];

              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col md:flex-row items-stretch group"
                >
                  {/* Timeline Dot */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, margin: "-200px" }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="hidden md:flex absolute -left-[2px] sm:left-[6px] top-12 w-[34px] h-[34px] rounded-full bg-white border-[2px] border-[#47216B] items-center justify-center z-20 shadow-[0_0_0_8px_rgba(255,255,255,1)]"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[#47216B]"></div>
                  </motion.div>

                  {/* Card Container */}
                  <div className="w-full md:ml-[60px] lg:ml-[80px] flex flex-col lg:flex-row bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md">
                    
                    {/* Left: Image with Giant Number Overlay */}
                    <div className="relative w-full lg:w-[35%] h-[240px] lg:h-auto overflow-hidden shrink-0">
                      <img 
                        src={imageSrc} 
                        alt={step.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                      
                      {/* Giant Number */}
                      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex items-center justify-center pointer-events-none mix-blend-overlay opacity-60">
                        <span className="text-[180px] lg:text-[240px] font-bold text-white leading-none tracking-tighter">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Right: Content */}
                    <div className="p-8 lg:p-12 w-full flex flex-col justify-center">
                      <h3 className="text-[28px] lg:text-[32px] font-medium text-gray-900 mb-3 tracking-tight">
                        {step.title}
                      </h3>
                      
                      <p className="text-gray-600 text-[16px] leading-relaxed mb-8">
                        {mainDesc}
                      </p>

                      {bullets.length > 0 && (
                        <div className="flex flex-col gap-5 mb-8">
                          {bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-4">
                              <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full border border-[#47216B]/30 flex items-center justify-center text-[#47216B]">
                                <Check className="w-3 h-3" strokeWidth={3} />
                              </div>
                              <span className="text-[15px] text-gray-700 leading-relaxed">
                                {bullet}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Bottom highlighted 'You get' box (simulated based on image) */}
                      <div className="mt-auto bg-[#47216B]/[0.04] border border-[#47216B]/10 rounded-lg p-5 flex items-start gap-3">
                        <span className="text-[14px] font-semibold text-[#47216B] shrink-0">
                          Outcome:
                        </span>
                        <span className="text-[14px] text-[#47216B]/80 leading-snug">
                          Clear execution path, optimized workflows, and fully integrated solutions tailored to {step.title.toLowerCase()}.
                        </span>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
