"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Bot, FileText, TrendingUp, Settings, Search, ShieldCheck, 
  Key, Cloud, Database, CreditCard, UserCheck, 
  Rocket, PieChart, Network, Layout, Zap, Smartphone, 
  Target, Fingerprint, Bell, RefreshCcw, Store, Cpu, Monitor 
} from "lucide-react";
import { ServiceContent, SERVICES_CONTENT_MAP, DEFAULT_SERVICE_KEY } from "./servicesContentData";

interface ServicesCatalogProps {
  service?: ServiceContent;
}

const getIconForTitle = (title: string) => {
  const t = title.toLowerCase();
  
  // AI & Data
  if (t.includes('ai agent') || t.includes('autonomous') || t.includes('llm')) return Bot;
  if (t.includes('document') || t.includes('ocr')) return FileText;
  if (t.includes('predictive') || t.includes('analytics') || t.includes('machine learning')) return TrendingUp;
  if (t.includes('robotic') || t.includes('rpa') || t.includes('operations')) return Settings;
  if (t.includes('search') || t.includes('rag') || t.includes('seo')) return Search;
  if (t.includes('fraud') || t.includes('security') || t.includes('auth')) return ShieldCheck;
  if (t.includes('database') || t.includes('data isolation') || t.includes('data')) return Database;

  // Custom Software & Cloud
  if (t.includes('ownership') || t.includes('ip')) return Key;
  if (t.includes('cloud')) return Cloud;
  if (t.includes('legacy') || t.includes('modernization')) return Monitor;
  if (t.includes('api') || t.includes('ecosystem') || t.includes('integration')) return Network;
  
  // SaaS & Billing
  if (t.includes('billing') || t.includes('payments')) return CreditCard;
  if (t.includes('role-based') || t.includes('rbac')) return UserCheck;
  if (t.includes('onboarding')) return Rocket;
  if (t.includes('dashboard')) return PieChart;
  
  // Web & Digital
  if (t.includes('ui/ux') || t.includes('design') || t.includes('layouts')) return Layout;
  if (t.includes('speed') || t.includes('load')) return Zap;
  if (t.includes('mobile') || t.includes('ios') || t.includes('android')) return Smartphone;
  if (t.includes('funnels') || t.includes('cta')) return Target;
  
  // Mobile specific
  if (t.includes('biometric')) return Fingerprint;
  if (t.includes('push')) return Bell;
  if (t.includes('offline') || t.includes('sync')) return RefreshCcw;
  if (t.includes('store') || t.includes('publishing')) return Store;
  
  // Default
  return Cpu;
};

export default function ServicesCatalog({ service = SERVICES_CONTENT_MAP[DEFAULT_SERVICE_KEY] }: ServicesCatalogProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#fafafa] font-sans border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-[#47216B] font-medium text-lg mb-3">Value Proposition</h3>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 tracking-tight mb-4 max-w-4xl">
            {service.catalogQuestion}
            <span className="text-[#47216B]">?</span>
          </h2>
          <p className="text-gray-700 text-[17px] leading-relaxed max-w-3xl font-medium">
            {service.catalogSubtext}
          </p>
        </motion.div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.valuePropositions.map((item, index) => {
            const Icon = getIconForTitle(item.title);
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-100 p-8 shadow-[0_2px_15px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-10px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col group"
              >
                {/* Step indicator mimicking the icon placement */}
                <div className="mb-5 flex items-center justify-center w-12 h-12 rounded-lg bg-[#47216B]/10 text-[#47216B] transition-colors duration-300 group-hover:bg-[#47216B] group-hover:text-white">
                  <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">
                  {item.title}
                </h3>
                
                <p className="text-gray-700 text-[15px] leading-relaxed flex-1 font-medium">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
