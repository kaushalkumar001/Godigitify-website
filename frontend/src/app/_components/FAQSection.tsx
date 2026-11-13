"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

interface InnerFAQ {
  question: string;
  answer: string;
}
const FAQ_ITEMS: InnerFAQ[] = [
  {
    question: "What services does Godigitify offer?",
    answer:
      "Godigitify builds complete digital ecosystems including websites, web applications, mobile apps, e-commerce platforms, AI-powered solutions, automation systems, branding, and digital growth infrastructure.",
  },
  {
    question: "How does Godigitify build a digital product?",
    answer:
      "We follow an end-to-end process covering discovery, strategy, UI/UX design, development, testing, deployment, and post-launch optimization. Every solution is designed around your business goals, users, and long-term scalability.",
  },
  {
    question: "Can Godigitify build a custom website or web application?",
    answer:
      "Yes. We create custom, high-performance websites and web applications tailored to your requirements, with modern architecture, responsive experiences, secure integrations, and scalable infrastructure.",
  },
  {
    question: "Does Godigitify provide AI and automation solutions?",
    answer:
      "Yes. We integrate AI, intelligent workflows, and business automation to reduce repetitive processes, improve efficiency, and create smarter digital experiences tailored to your operations.",
  },
  {
    question: "How much does a project with Godigitify cost?",
    answer:
      "Project pricing depends on the scope, complexity, features, integrations, and technology requirements. After understanding your requirements, we provide a clear project roadmap and tailored quotation.",
  },
];

const jsonLdFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What distinguishes Godigitify™ from legacy IT consulting firms?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Godigitify™ combines cutting-edge AI automation, luxury design aesthetics, and production-tested software engineering to eliminate bloat and ship mission-critical digital solutions with 3x speed.",
      },
    },
    {
      "@type": "Question",
      "name": "How does Godigitify™ secure enterprise data in AI workflows?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "We enforce SOC2-aligned architectures, isolated multi-tenant vector stores, zero-trust network policies, and end-to-end data encryption across all deployments.",
      },
    },
    ...FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  ],
};

// Canvas Starry Complete Particle Circle / Sphere Component
function ParticleDome() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 2 : 2;

    const particleCount = 3800;
    const particles: { theta: number; phi: number; r: number; size: number; alpha: number; speed: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1); // Uniform spherical distribution
      const r = 1 + (Math.random() - 0.5) * 0.05;
      const size = Math.random() * 1.5 + 0.35;
      const alpha = Math.random() * 0.7 + 0.3;
      const speed = (Math.random() - 0.5) * 0.0006;

      particles.push({ theta, phi, r, size, alpha, speed });
    }

    let yaw = 0;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      yaw += 0.0014;

      const cx = width / 2;
      const cy = height / 2;
      // Globe radius matched precisely to span behind "Start your free website trial"
      const radius = Math.min(width * 0.44, height * 0.44, 275);

      // Subtle ambient depth glow
      const domeGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.15);
      domeGlow.addColorStop(0, "rgba(255, 255, 255, 0.03)");
      domeGlow.addColorStop(0.7, "rgba(255, 255, 255, 0.01)");
      domeGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = domeGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Complete 360-degree spherical stardust particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.theta += p.speed;

        const currentTheta = p.theta + yaw;
        const currentPhi = p.phi;

        const x3d = p.r * Math.sin(currentPhi) * Math.sin(currentTheta);
        const y3d = p.r * Math.cos(currentPhi);
        const z3d = p.r * Math.sin(currentPhi) * Math.cos(currentTheta);

        const px = cx + x3d * radius;
        const py = cy + y3d * radius;

        const zNorm = (z3d + 1) / 2;
        const finalAlpha = Math.max(0.12, Math.min(1, p.alpha * (0.3 + zNorm * 0.7)));

        ctx.fillStyle = `rgba(255, 255, 255, ${finalAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size * (0.7 + zNorm * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default function FAQSection() {
  const [isFaqOpen, setIsFaqOpen] = useState<boolean>(false);
  const [isSupportOpen, setIsSupportOpen] = useState<boolean>(false);
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);

  // Track scroll progression for smooth upward floating motion
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Buttery physics-based spring damping
  const smoothSectionProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
  });

  const faqParallaxY = useTransform(smoothSectionProgress, [0, 1], [35, -35]);
  const ctaParallaxY = useTransform(smoothSectionProgress, [0.3, 1], [30, -30]);

  const toggleQuestion = (idx: number) => {
    setOpenQuestionIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="w-full bg-gradient-to-b from-[#374151] via-[#111215] via-15% to-black text-white pt-16 sm:pt-24 pb-0 relative overflow-hidden will-change-transform"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQ) }}
      />
      <motion.div
        style={{ y: faqParallaxY }}
        className="w-full max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10 will-change-transform"
      >
        {/* Master Row 1: Frequently asked questions */}
        <div className="border-t border-white/80">
          {/* Full-width clickable horizontal bar */}
          <button
            type="button"
            onClick={() => setIsFaqOpen((prev) => !prev)}
            aria-expanded={isFaqOpen}
            className="w-full py-8 sm:py-10 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-normal tracking-[-0.02em] text-white group-hover:text-neutral-300 transition-colors duration-200 leading-tight">
              Frequently asked questions
            </h2>
            <div className="w-10 h-10 flex items-center justify-center text-white/90 group-hover:text-white transition-colors duration-200">
              <span className="text-3xl sm:text-4xl font-light leading-none select-none inline-block">
                {isFaqOpen ? "−" : "+"}
              </span>
            </div>
          </button>

          {/* Expanded 2-Column FAQ Layout matching uploaded Squarespace screenshot */}
          <AnimatePresence initial={false}>
            {isFaqOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: "auto",
                  opacity: 1,
                  transition: {
                    height: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
                    opacity: { duration: 0.3, delay: 0.05 },
                  },
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: {
                    height: { duration: 0.3, ease: [0.25, 1, 0.5, 1] },
                    opacity: { duration: 0.15 },
                  },
                }}
                className="overflow-hidden pb-4 sm:pb-6"
              >
                {/* 2-Column Grid: Blank Left Column + Right Accordion Column */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Column Spacer matching screenshot */}
                  <div className="hidden lg:block lg:col-span-5" />

                  {/* Right Column: Questions Stack with Top Border */}
                  <div className="lg:col-span-7 border-t border-[#4b5563]/50">
                    {FAQ_ITEMS.map((faq, index) => {
                      const isOpen = openQuestionIdx === index;

                      return (
                        <div
                          key={index}
                          className="border-b border-[#4b5563]/40 transition-colors duration-200"
                        >
                          <button
                            type="button"
                            onClick={() => toggleQuestion(index)}
                            aria-expanded={isOpen}
                            className="w-full py-6 sm:py-7 flex items-center justify-between text-left gap-6 group cursor-pointer focus:outline-none"
                          >
                            <span className="text-base sm:text-lg lg:text-[19px] font-normal text-white group-hover:text-neutral-300 transition-colors duration-200 leading-snug">
                              {faq.question}
                            </span>

                            <div className="shrink-0 w-6 h-6 flex items-center justify-center text-white/80 group-hover:text-white">
                              <motion.span
                                animate={{ rotate: isOpen ? 45 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="text-2xl font-light leading-none select-none inline-block"
                              >
                                +
                              </motion.span>
                            </div>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                key="answer"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                  transition: {
                                    height: { duration: 0.35, ease: [0.25, 1, 0.5, 1] },
                                    opacity: { duration: 0.25, delay: 0.08 },
                                  },
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                  transition: {
                                    height: { duration: 0.25, ease: [0.25, 1, 0.5, 1] },
                                    opacity: { duration: 0.15 },
                                  },
                                }}
                                className="overflow-hidden"
                              >
                                <p className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed pb-7 pt-1 pr-6 max-w-2xl">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Master Row 2: 24/7 Support */}
        <div className="border-t border-white border-b border-white/80 mt-6 sm:mt-10">
          <button
            type="button"
            onClick={() => setIsSupportOpen((prev) => !prev)}
            aria-expanded={isSupportOpen}
            className="w-full py-8 sm:py-10 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-normal tracking-tight text-white group-hover:text-neutral-300 transition-colors duration-200">
              24/7 Support
            </h2>
            <div className="w-10 h-10 flex items-center justify-center text-white/90 group-hover:text-white transition-colors duration-200">
              <motion.span
                animate={{ rotate: isSupportOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="text-3xl sm:text-4xl font-light leading-none select-none inline-block"
              >
                +
              </motion.span>
            </div>
          </button>

          {/* Support Details when open */}
          <AnimatePresence initial={false}>
            {isSupportOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: "auto",
                  opacity: 1,
                  transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: 0.25 },
                }}
                className="overflow-hidden pb-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#4b5563]/40">
                  <div className="p-6 bg-neutral-900/60 border border-[#4b5563]/40 rounded-sm">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Direct Access to Experts
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      Collaborate directly with Godigitify’s engineers, technical leads, and solution architects for faster decisions, clear communication, and seamless project execution.
                    </p>
                  </div>
                  <div className="p-6 bg-neutral-900/60 border border-[#4b5563]/40 rounded-sm">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Reliable Performance & Proactive Monitoring
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      Keep critical systems running smoothly with proactive monitoring, performance optimization, and responsive technical support tailored to your business needs.
                    </p>
                  </div>
                  <div className="p-6 bg-neutral-900/60 border border-[#4b5563]/40 rounded-sm">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Flexible Global Collaboration
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      Work seamlessly across time zones with flexible communication, coordinated delivery, and collaboration designed to support distributed teams and global business operations.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Bottom Hero Call to Action with Starry Particle Globe and Spring Parallax */}
      <motion.div
        style={{ y: ctaParallaxY }}
        className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] flex items-center justify-center text-center px-4 sm:px-6 my-16 sm:my-20 overflow-hidden bg-black will-change-transform"
      >
        {/* Starry 3D Particle Globe Canvas */}
        <ParticleDome />

        {/* Foreground Content fitted exactly to globe proportions */}
        <div className="relative z-10 max-w-[620px] mx-auto flex flex-col items-center justify-center text-center select-none px-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.015em] text-white leading-[1.18] mb-1 text-center">
            Accelerate Your Digital<br />
         Growth
          </h2>

          <p className="text-[12px] sm:text-[13px] text-white/85 font-normal tracking-tight mt-6 sm:mt-8 mb-6 sm:mb-8 text-center">
            No credit card required. Cancel anytime.
          </p>

          <Link
            href="/contact"
            className="inline-block px-7 py-3 bg-white text-black font-semibold text-xs tracking-wider uppercase rounded-xs hover:bg-neutral-200 transition-all duration-150 shadow-md cursor-pointer text-center"
          >
            Get Started Now
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
