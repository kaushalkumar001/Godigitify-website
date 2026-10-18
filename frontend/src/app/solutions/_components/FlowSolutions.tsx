"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PlusSquare, Database, Cloud, Smartphone, BrainCircuit, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const HEALTHCARE_SERVICES = [
  {
    id: "healthcare-management",
    title: "Healthcare Management",
    subtext: "Custom platforms for care coordination, treatment tracking, and better patient outcomes",
    icon: PlusSquare,
    details: {
      title: "Care Management",
      description: "Smart Data builds custom platforms that empower healthcare teams to manage care plans, track assessments, and improve collaboration across the continuum of care. Our tools support both clinical and administrative workflows, boosting efficiency and outcomes.",
      bullets: [
        "Build or integrate with care, case and claims management systems.",
        "Enable treatment tracking, plan authoring, and field assessments",
        "Support offline mobile access for in-home or remote care teams"
      ],
      image: "/images/solutions/process-discovery.jpg" 
    }
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    subtext: "Turn siloed healthcare data into actionable insights with modern data pipelines and reporting",
    icon: Database,
    details: {
      title: "Data & Analytics",
      description: "Unlock the full potential of your healthcare data. We design secure data lakes, enterprise data warehouses, and advanced BI dashboards that turn raw information into strategic insights for better patient care.",
      bullets: [
        "Centralize disparate healthcare data into secure repositories.",
        "Design interactive dashboards for clinical and financial metrics.",
        "Implement real-time reporting for population health management."
      ],
      image: "/images/solutions/process-development.jpg"
    }
  },
  {
    id: "cloud-integration",
    title: "Cloud & Integration",
    subtext: "Modernize legacy systems and connect your health ecosystem with secure, cloud-native solutions",
    icon: Cloud,
    details: {
      title: "Cloud & Integration",
      description: "Seamlessly integrate your healthcare applications. We specialize in HL7, FHIR, and API-driven architectures to ensure secure, interoperable data exchange between EHRs, lab systems, and patient portals.",
      bullets: [
        "Modernize legacy infrastructure to secure cloud environments.",
        "Ensure seamless interoperability with HL7 and FHIR standards.",
        "Develop robust APIs for secure third-party health integrations."
      ],
      image: "/images/solutions/process-design.jpg"
    }
  },
  {
    id: "mobile-portals",
    title: "Mobile & Portals",
    subtext: "Deliver HIPAA-compliant mobile apps and web portals that empower patients and providers",
    icon: Smartphone,
    details: {
      title: "Mobile & Portals",
      description: "Engage patients and streamline provider workflows with intuitive mobile applications and web portals. We build secure, HIPAA-compliant platforms for telehealth, appointment scheduling, and patient engagement.",
      bullets: [
        "Build secure patient portals for lab results and messaging.",
        "Develop telehealth applications with secure video integration.",
        "Design provider apps for on-the-go access to patient records."
      ],
      image: "/images/solutions/process-discovery.jpg"
    }
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    subtext: "Prepare for the future with predictive analytics, RPA, and AI-powered healthcare tools",
    icon: BrainCircuit,
    details: {
      title: "AI & Automation",
      description: "Leverage artificial intelligence to automate administrative tasks, predict patient risks, and assist in clinical decision-making. Our AI solutions reduce burnout and improve the quality of care.",
      bullets: [
        "Implement predictive models for patient risk stratification.",
        "Automate repetitive administrative workflows with RPA.",
        "Deploy AI-driven tools for medical image analysis and diagnostics."
      ],
      image: "/images/solutions/process-development.jpg"
    }
  }
];

export default function FlowSolutions() {
  const [activeTab, setActiveTab] = useState(HEALTHCARE_SERVICES[0].id);

  const activeService = HEALTHCARE_SERVICES.find(s => s.id === activeTab) || HEALTHCARE_SERVICES[0];

  return (
    <section className="py-20 lg:py-24 bg-white text-neutral-900 w-full overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Header */}
        <div className="mb-10 lg:mb-12">
          <h3 className="text-[#47216B] font-medium text-lg sm:text-xl tracking-wide mb-3">
            Our Healthcare Services
          </h3>
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 tracking-tight">
            Smart Data. Smarter Insights.
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Column: Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {HEALTHCARE_SERVICES.map((service) => {
              const isActive = activeTab === service.id;
              const Icon = service.icon;

              return (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  className={`text-left w-full p-5 lg:p-6 rounded-xl border-2 transition-all duration-300 ${
                    isActive 
                      ? "bg-white border-[#47216B] shadow-sm" 
                      : "bg-[#F9F9F9] border-transparent hover:bg-neutral-50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Icon className={`w-6 h-6 shrink-0 mt-0.5 ${isActive ? "text-[#47216B]" : "text-gray-500"}`} />
                    <div>
                      <h4 className={`text-lg font-semibold mb-1 ${isActive ? "text-gray-900" : "text-gray-700"}`}>
                        {service.title}
                      </h4>
                      <p className="text-[13px] sm:text-sm text-gray-700 leading-relaxed font-medium pr-2">
                        {service.subtext}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Content */}
          <div className="lg:col-span-8">
            <div className="bg-[#F8F9F6] rounded-2xl p-8 lg:p-12 h-full flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow flex flex-col"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-10">
                    <div>
                      <h3 className="text-2xl sm:text-[32px] font-semibold text-gray-900 mb-5 tracking-tight">
                        {activeService.details.title}
                      </h3>
                      <p className="text-gray-700 text-[15px] sm:text-base leading-relaxed">
                        {activeService.details.description}
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-4 justify-center md:pl-4">
                      {activeService.details.bullets.map((bullet, idx) => (
                        <div key={idx} className="flex items-start gap-3.5">
                          <CheckCircle2 className="w-[18px] h-[18px] shrink-0 text-[#47216B] mt-1 stroke-[2.5]" />
                          <p className="text-[14px] sm:text-[15px] text-gray-700 leading-relaxed font-medium">
                            {bullet}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative w-full h-[280px] sm:h-[340px] rounded-xl overflow-hidden mt-auto shadow-sm">
                    <Image
                      src={activeService.details.image}
                      alt={activeService.details.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
