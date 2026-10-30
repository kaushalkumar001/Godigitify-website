"use client";

import React from "react";
import Link from "next/link";
import {
  FaXTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaEnvelope,
} from "react-icons/fa6";

export default function Footer() {
  // Directly mirrored from PRODUCTS_MEGA_DATA in Navbar.tsx
  const services = [
    { label: "AI & Agentic Solutions", href: "/products#ai-agentic-solutions" },
    { label: "Intelligent Process Automation", href: "/products#intelligent-process-automation" },
    { label: "Custom Software Engineering", href: "/products#custom-software" },
    { label: "Web & Digital Experience Engineering", href: "/products#web-digital" },
    { label: "Mobile App Development", href: "/products#mobile-apps" },
    { label: "SaaS & Product Engineering", href: "/products#product-saas" },
    { label: "UI/UX & Experience Design", href: "/products#ui-ux-design" },
    { label: "Digital Brand Engineering™", href: "/products#digital-brand-engineering" },
    { label: "Managed Technology Services", href: "/products#managed-tech-services" },
  ];

  // Directly mirrored from SOLUTIONS_CARDS_DATA in Navbar.tsx
  const coreSolutions = [
    { label: "Data Engineering & Pipelines", href: "/solutions#data-engineering-pipelines" },
    { label: "Data Warehousing & Architecture", href: "/solutions#data-warehousing-architecture" },
    { label: "Data Integration & Connectivity", href: "/solutions#data-integration-connectivity" },
    { label: "Business Intelligence & Reporting", href: "/solutions#business-intelligence-reporting" },
    { label: "Real-Time Data Dashboards", href: "/solutions#real-time-data-dashboards" },
    { label: "Executive & MIS Dashboards", href: "/solutions#executive-mis-dashboards" },
    { label: "Predictive & Advanced Analytics", href: "/solutions#predictive-advanced-analytics" },
    { label: "Customer Analytics", href: "/solutions#customer-analytics" },
    { label: "Marketing & Campaign Analytics", href: "/solutions#marketing-campaign-analytics" },
    { label: "Operational Performance Analytics", href: "/solutions#operational-performance-analytics" },
    { label: "AI-Ready Data Architecture", href: "/solutions#ai-ready-data-architecture" },
    { label: "Data Visualization & Insights", href: "/solutions#data-visualization-insights" },
  ];

  // Directly mirrored from Technology & Engineering in Navbar.tsx
  const technologyEngineering = [
    { label: "Cloud & Application Modernization", href: "/products#cloud-modernization" },
    { label: "Cybersecurity & Digital Trust", href: "/products#cybersecurity" },
    { label: "Data Engineering & Analytics", href: "/products#data-analytics" },
    { label: "Enterprise Integrations", href: "/products#enterprise-integrations" },
    { label: "Quality Engineering & Testing", href: "/products#quality-engineering" },
  ];

  // Directly mirrored from COMPANY_CARDS_DATA & Navbar items
  const company = [
    { label: "About Godigitify", href: "/about" },
    { label: "Founder & Leadership", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Get in Touch", href: "/contact" },
    { label: "Contact Us", href: "/contact" },
  ];

  // Directly mirrored from Navbar Actions & Connect
  const quickLinks = [
    { label: "Get Started", href: "/get-started" },
    { label: "Schedule Consultation", href: "/contact" },
    { label: "hello@godigitify.com", href: "mailto:hello@godigitify.com" },
    { label: "Privacy Policy", href: "/privacy-notice" },
    { label: "Terms & Conditions", href: "/terms-of-use" },
  ];

  const legalLinks = [
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Privacy Notice", href: "/privacy-notice" },
    { label: "Cookie Notice", href: "/cookie-notice" },
    { label: "Cookie Settings", href: "/cookie-settings" },
    { label: "Security & Trust Centre", href: "/security-trust-centre" },
  ];

  return (
    <footer className="w-full bg-white text-gray-700 pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 px-8 sm:px-14 md:px-20 lg:px-28 xl:px-36 2xl:px-44 font-sans select-text antialiased border-t border-gray-200">
      <div className="max-w-[1550px] mx-auto">
        {/* 5-Column Grid directly mirroring Navbar categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8 xl:gap-12 pb-14 sm:pb-16 items-start">
          {/* Column 1: Services */}
          <div>
            <h3 className="text-[#47216B] text-[16.5px] sm:text-[17px] font-semibold tracking-tight mb-5">
              Services
            </h3>
            <ul className="space-y-3 text-[14px] text-gray-700">
              {services.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-[#47216B] transition-colors duration-150 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Core Solutions */}
          <div>
            <h3 className="text-[#47216B] text-[16.5px] sm:text-[17px] font-semibold tracking-tight mb-5">
              Solutions
            </h3>
            <ul className="space-y-3 text-[14px] text-gray-700">
              {coreSolutions.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-[#47216B] transition-colors duration-150 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Technology & Engineering */}
          <div>
            <h3 className="text-[#47216B] text-[16.5px] sm:text-[17px] font-semibold tracking-tight mb-5">
              Technology & Engineering
            </h3>
            <ul className="space-y-3 text-[14px] text-gray-700">
              {technologyEngineering.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-[#47216B] transition-colors duration-150 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="text-[#47216B] text-[16.5px] sm:text-[17px] font-semibold tracking-tight mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-[14px] text-gray-700">
              {company.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-[#47216B] transition-colors duration-150 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Quick Links & Actions */}
          <div>
            <h3 className="text-[#47216B] text-[16.5px] sm:text-[17px] font-semibold tracking-tight mb-5">
              Get Started
            </h3>
            <ul className="space-y-3 text-[14px] text-gray-700">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-[#47216B] transition-colors duration-150 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full border-t border-gray-200 my-10 sm:my-14" />

        {/* Mid-Row: "How can we help? Contact us" & Social Icons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 sm:pb-14">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-medium tracking-tight text-gray-900 leading-snug">
              How can we help?{" "}
              <Link
                href="/contact"
                className="text-[#47216B] underline underline-offset-4 decoration-[#47216B] decoration-2 hover:opacity-85 transition-opacity inline-block font-medium"
              >
                Contact us
              </Link>
            </h2>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 sm:gap-6 text-gray-700">
            <a
              href="https://x.com/godigitify"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="text-gray-700 hover:text-[#47216B] transition-colors"
            >
              <FaXTwitter className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            </a>
            <a
              href="https://www.facebook.com/godigitify/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-gray-700 hover:text-[#47216B] transition-colors"
            >
              <FaFacebookF className="w-5 h-5 sm:w-[20px] sm:h-[20px]" />
            </a>
            <a
              href="https://www.linkedin.com/company/godigitifyofficial/posts/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-700 hover:text-[#47216B] transition-colors"
            >
              <FaLinkedinIn className="w-5 h-5 sm:w-[21px] sm:h-[21px]" />
            </a>
            <a
              href="https://youtube.com/@godigitify"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-gray-700 hover:text-[#47216B] transition-colors"
            >
              <FaYoutube className="w-5 h-5 sm:w-[23px] sm:h-[23px]" />
            </a>
            <a
              href="https://www.instagram.com/godigitify/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-700 hover:text-[#47216B] transition-colors"
            >
              <FaInstagram className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            </a>
            <a
              href="https://tiktok.com/@godigitify"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-gray-700 hover:text-[#47216B] transition-colors"
            >
              <FaTiktok className="w-5 h-5 sm:w-[21px] sm:h-[21px]" />
            </a>
          </div>
        </div>

        {/* Bottom Row: Legal Links & Copyright */}
        <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-2 text-xs sm:text-[13px] text-gray-700 pt-2">
          {legalLinks.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="hover:text-[#47216B] transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
          <span className="text-gray-700 font-medium">
            © 2026 Godigitify LLP. All rights reserved.
          </span>
        </div>
      </div>

      {/* Floating Contact Sales Button */}
      <a
        href="/contact"
        aria-label="Contact Sales"
        className="fixed bottom-6 right-6 z-50 bg-[#47216B] hover:bg-[#381a54] text-white font-semibold text-[14px] px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <FaEnvelope className="w-4 h-4 text-white" />
        <span>Contact Sales</span>
      </a>
    </footer>
  );
}
