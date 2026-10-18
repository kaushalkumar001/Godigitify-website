"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Check, X, Settings, Briefcase, Landmark, HardDrive, Stethoscope,
  Building2, Home, Key, GraduationCap, MonitorPlay, 
  Bitcoin, CreditCard, Video, Newspaper, Truck, Cloud, Smartphone
} from "lucide-react";

const getRelevantIndustries = (title: string) => {
  const t = title.toLowerCase();
  
  if (t.includes('real estate')) return ["Commercial Real Estate", "Residential", "Property Management", "Brokerages", "REITs"];
  if (t.includes('education')) return ["Universities", "K-12 Schools", "EdTech Startups", "Online Academies", "Tutoring Centers"];
  if (t.includes('health')) return ["Hospitals", "Private Clinics", "HealthTech", "Telemedicine", "Pharmacies"];
  if (t.includes('fintech') || t.includes('finance')) return ["Retail Banking", "Wealth Management", "InsurTech", "Crypto Exchanges", "Payment Gateways"];
  if (t.includes('media')) return ["Digital Publishers", "Streaming Services", "News Agencies", "Entertainment", "Broadcasting"];
  if (t.includes('ai') || t.includes('automation')) return ["Manufacturing", "Professional Services", "Financial Services", "Supply Chain", "Healthcare"];
  if (t.includes('cloud') || t.includes('cyber')) return ["Enterprise IT", "Financial Services", "Healthcare", "Government", "E-commerce"];
  if (t.includes('mobile')) return ["Consumer Apps", "On-Demand Services", "M-Commerce", "Health & Fitness", "Social Media"];
  if (t.includes('web')) return ["E-commerce", "SaaS Platforms", "Corporate Brands", "Media Outlets", "Marketplaces"];
  if (t.includes('software') || t.includes('engineering')) return ["Enterprise", "B2B SaaS", "Logistics", "Fintech", "Healthcare"];
  
  // Default fallback
  return ["Manufacturing", "Professional Services", "Financial Services", "Legacy Systems", "Healthcare"];
}

const getIconForIndustry = (industry: string) => {
  const i = industry.toLowerCase();
  if (i.includes('finance') || i.includes('bank') || i.includes('wealth')) return Landmark;
  if (i.includes('health') || i.includes('clinic') || i.includes('hospital') || i.includes('pharm') || i.includes('telemed')) return Stethoscope;
  if (i.includes('commercial') || i.includes('reit')) return Building2;
  if (i.includes('residential') || i.includes('home')) return Home;
  if (i.includes('property') || i.includes('broker')) return Key;
  if (i.includes('university') || i.includes('school') || i.includes('tutor')) return GraduationCap;
  if (i.includes('edtech') || i.includes('online')) return MonitorPlay;
  if (i.includes('crypto') || i.includes('bitcoin')) return Bitcoin;
  if (i.includes('payment') || i.includes('commerce') || i.includes('consumer')) return CreditCard;
  if (i.includes('streaming') || i.includes('video') || i.includes('entertain')) return Video;
  if (i.includes('news') || i.includes('publish') || i.includes('media') || i.includes('broadcast')) return Newspaper;
  if (i.includes('logistics') || i.includes('supply')) return Truck;
  if (i.includes('saas') || i.includes('cloud') || i.includes('it')) return Cloud;
  if (i.includes('app') || i.includes('mobile')) return Smartphone;
  if (i.includes('professional')) return Briefcase;
  if (i.includes('legacy') || i.includes('enterprise')) return HardDrive;
  return Settings; // Fallback
}

export interface FeatureRow {
  capability: string;
  godigitifyStandard: string;
  impactMetric: string;
}

export interface FeatureMatrixProps {
  title: string;
  rows: FeatureRow[];
}

export default function FeatureMatrix({ title, rows = [] }: FeatureMatrixProps) {
  // Split the rows into two halves for the two columns
  const halfLength = Math.ceil(rows.length / 2);
  const leftRows = rows.slice(0, halfLength);
  const rightRows = rows.slice(halfLength);

  return (
    <section className="w-full py-20 sm:py-28 px-6 sm:px-12 lg:px-20 xl:px-28 bg-[#fafafa] font-sans">
      <div className="max-w-[1360px] mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-gray-100 text-[13px] font-medium text-gray-800 shadow-[0_2px_10px_rgba(0,0,0,0.03)] mb-6">
            <span>Is This Right For You?</span>
          </div>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-bold text-gray-900 tracking-tight">
            Built for Companies Ready to Act on {title}
          </h2>
        </motion.div>

        {/* Split Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col lg:flex-row mb-16"
        >
          {/* Left Column */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-200 bg-white">
            <div className="inline-block px-5 py-2.5 rounded-full bg-[#47216B] text-white text-[15px] font-medium mb-12 shadow-sm">
              This is for you if...
            </div>
            
            <div className="flex flex-col gap-6">
              {leftRows.map((row, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#47216B] flex items-center justify-center">
                    <Check className="w-[14px] h-[14px] text-white" strokeWidth={3} />
                  </div>
                  <span className="text-[15px] text-gray-800 font-medium leading-relaxed">
                    {row.godigitifyStandard}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 bg-gray-50/50">
            <div className="inline-block px-5 py-2.5 rounded-full bg-gray-200 text-gray-700 text-[15px] font-medium mb-12">
              Probably not for you if...
            </div>
            
            <div className="flex flex-col gap-8">
              {rightRows.map((row, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#f87171] flex items-center justify-center">
                    <X className="w-[14px] h-[14px] text-white" strokeWidth={3} />
                  </div>
                  <div>
                    <span className="text-[15px] text-gray-600 leading-relaxed block mb-1.5">
                      {row.godigitifyStandard}
                    </span>
                    <span className="text-[13px] font-medium text-[#47216B]">
                      → {row.impactMetric}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Industries Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-[24px] font-semibold text-gray-900 mb-8">
            Especially relevant for
          </h3>
          
          <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
            {getRelevantIndustries(title).map((industry, idx) => {
              const Icon = getIconForIndustry(industry);
              return (
                <div key={idx} className="flex items-center gap-3 border-l-[2px] border-[#47216B] pl-3">
                  <Icon className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
                  <span className="text-gray-700 font-medium text-[15px]">{industry}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
