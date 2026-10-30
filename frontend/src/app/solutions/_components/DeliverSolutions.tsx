"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const CARDS_DATA = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the business, processes, users, market and objectives.",
    isPurple: false,
  },
  {
    number: "02",
    title: "Architect",
    description: "Design the technology, experience, security and growth architecture.",
    isPurple: true,
  },
  {
    number: "03",
    title: "Engineer",
    description: "Build the platform, application, automation or digital ecosystem.",
    isPurple: false,
  },
  {
    number: "04",
    title: "Secure",
    description: "Embed digital trust, security controls, reliability and governance.",
    isPurple: true,
  },
  {
    number: "05",
    title: "Activate",
    description: "Deploy technology and activate relevant customer, business and brand channels.",
    isPurple: false,
  },
  {
    number: "06",
    title: "Scale",
    description: "Measure, optimize, automate further and continuously evolve.",
    isPurple: true,
  },
];

const Card = ({
  number,
  title,
  description,
  isPurple,
  index,
}: {
  number: string;
  title: string;
  description: string;
  isPurple?: boolean;
  index: number;
}) => {
  // Cards in right column (01, 03, 05) have even indices: 0, 2, 4. They should come from right.
  // Cards in left column (02, 04, 06) have odd indices: 1, 3, 5. They should come from left.
  const isRightColumn = index % 2 === 0;
  const initialX = isRightColumn ? 100 : -100;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: "-10%" }}
      transition={{ 
        duration: 1.5, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={`relative p-10 lg:p-12 h-[340px] sm:h-[380px] flex flex-col overflow-hidden ${
        isPurple ? "bg-[#47216B] text-white" : "bg-[#F4F4F4] text-gray-900"
      }`}
    >
      <div className={`text-3xl lg:text-[32px] font-semibold tracking-tight relative z-10 ${
        isPurple ? "text-white" : "text-gray-900"
      }`}>
        {number}
      </div>
      
      <div className="mt-auto relative z-10">
        <h3 className={`text-2xl lg:text-[26px] font-bold mb-4 tracking-tight ${
          isPurple ? "text-white" : "text-gray-900"
        }`}>
          {title}
        </h3>
        
        {/* Animated separator line */}
        <motion.div 
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full h-px mb-4 ${isPurple ? "bg-white/20" : "bg-gray-900/15"}`} 
        />
        
        <p className={`text-[15px] font-medium leading-relaxed ${
          isPurple ? "text-gray-200" : "text-gray-700"
        }`}>
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default function DeliverSolutions({ solutionTitle }: { solutionTitle?: string } = {}) {
  const containerRef = useRef(null);
  
  // Setup scroll progress for Parallax effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth spring physics for parallax so it feels incredibly premium
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Desktop parallax values: Left column slides up slightly, Right column slides down slightly
  const yLeft = useTransform(smoothProgress, [0, 1], [40, -40]);
  const yRight = useTransform(smoothProgress, [0, 1], [-40, 40]);

  // Separate the data into columns for desktop
  const leftColumnCards = CARDS_DATA.filter((_, idx) => idx % 2 !== 0); // 02, 04, 06 (Odd indices)
  const rightColumnCards = CARDS_DATA.filter((_, idx) => idx % 2 === 0); // 01, 03, 05 (Even indices)

  return (
    <section ref={containerRef} className="py-20 lg:py-32 bg-white w-full overflow-hidden select-text">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Header Section */}
        <div className="mb-16 md:mb-24 max-w-4xl relative z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-gray-900 tracking-tight leading-[1.1]"
          >
            <span className="text-[#47216B]">DELIVERY</span> Framework
            <span className="block text-2xl sm:text-3xl font-medium mt-6 text-gray-700 tracking-normal">
              {solutionTitle ? `— Engineering ${solutionTitle} at Enterprise Scale` : "— The Godigitify™ Digital Transformation"}
            </span>
          </motion.h2>
        </div>

        {/* --- MOBILE LAYOUT: Normal single column flow, no parallax --- */}
        <div className="flex md:hidden flex-col gap-8 mb-16 relative z-10">
          {CARDS_DATA.map((card, idx) => (
            <Card key={card.number} {...card} index={idx} />
          ))}
        </div>

        {/* --- DESKTOP LAYOUT: Parallax Masonry grid --- */}
        <div className="hidden md:grid grid-cols-2 gap-8 lg:gap-12 items-start mb-24 relative z-10">
          
          {/* Left Column (02, 04, 06) - Staggered down & Parallax Up */}
          <motion.div style={{ y: yLeft }} className="flex flex-col gap-8 lg:gap-12 pt-16 lg:pt-24">
            {leftColumnCards.map((card, idx) => (
              <Card key={card.number} {...card} index={idx * 2 + 1} />
            ))}
          </motion.div>

          {/* Right Column (01, 03, 05) - Starts at top & Parallax Down */}
          <motion.div style={{ y: yRight }} className="flex flex-col gap-8 lg:gap-12">
            {rightColumnCards.map((card, idx) => (
              <Card key={card.number} {...card} index={idx * 2} />
            ))}
          </motion.div>

        </div>

        {/* Footer Flow Representation */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.1 }
            }
          }}
          className="w-full border-t border-gray-200 pt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-4 text-[13px] sm:text-[15px] font-semibold text-[#47216B] uppercase tracking-widest text-center relative z-20"
        >
          {['Discover', 'Architect', 'Engineer', 'Secure', 'Activate', 'Scale'].map((step, idx, arr) => (
            <React.Fragment key={step}>
              <motion.span 
                variants={{
                  hidden: { opacity: 0, x: -10, filter: "blur(4px)" },
                  visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { ease: "easeOut", duration: 0.5 } }
                }}
              >
                {step}
              </motion.span>
              {idx < arr.length - 1 && (
                <motion.span 
                  variants={{
                    hidden: { opacity: 0, scale: 0.5 },
                    visible: { opacity: 1, scale: 1, transition: { ease: "easeOut", duration: 0.5 } }
                  }}
                  className="text-gray-400"
                >
                  →
                </motion.span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
