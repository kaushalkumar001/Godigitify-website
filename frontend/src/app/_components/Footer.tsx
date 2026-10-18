"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-700 pt-14 sm:pt-20 pb-6 sm:pb-10 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden select-none border-t border-gray-200">
      <div className="max-w-[1550px] mx-auto">
        {/* Top 4-Column Grid with Vertical Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 sm:pb-24 items-start">
          {/* Column 1: COMPANY */}
          <div className="lg:col-span-3 border-l border-gray-200 pl-5 sm:pl-6">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#47216B] mb-6">
              COMPANY
            </h3>
            <ul className="space-y-2.5 text-base sm:text-[17px] text-gray-700 font-normal">
              <li>
                <Link href="/" className="hover:text-[#47216B] transition-colors block">
                  Homepage
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#47216B] transition-colors block">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#47216B] transition-colors block">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#47216B] transition-colors block">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#47216B] transition-colors block">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#47216B] transition-colors block">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: SOLUTIONS */}
          <div className="lg:col-span-3 border-l border-gray-200 pl-5 sm:pl-6">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#47216B] mb-6">
              SOLUTIONS
            </h3>
            <ul className="space-y-2.5 text-base sm:text-[17px] text-gray-700 font-normal">
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">AI & Automation</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Custom Software</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Web & Digital Experiences</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Mobile Apps</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">SaaS & Digital Products</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Cloud & Modernization</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Cybersecurity</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Data & Analytics</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">UI/UX & Experience Design</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Quality Engineering & Testing</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Digital Brand Engineering™</Link></li>
              <li><Link href="/solutions" className="hover:text-[#47216B] transition-colors block">Managed Technology Services</Link></li>
            </ul>
          </div>

          {/* Column 3: PRODUCTS */}
          <div className="lg:col-span-3 border-l border-gray-200 pl-5 sm:pl-6">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#47216B] mb-6">
              PRODUCTS
            </h3>
            <ul className="space-y-2.5 text-base sm:text-[17px] text-gray-700 font-normal">
              <li><Link href="/products#ai-automation" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">AI & Intelligent Automation</Link></li>
              <li><Link href="/products#custom-software" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Custom Software Engineering</Link></li>
              <li><Link href="/products#product-saas" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Product & SaaS Engineering</Link></li>
              <li><Link href="/products#web-digital" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Web & Digital Experience Engineering</Link></li>
              <li><Link href="/products#mobile-apps" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Mobile App Development</Link></li>
              <li><Link href="/products#cloud-modernization" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Cloud & Application Modernization</Link></li>
              <li><Link href="/products#data-analytics" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Data Engineering & Analytics</Link></li>
              <li><Link href="/products#cybersecurity" onClick={() => { if (typeof window !== "undefined" && window.location.pathname === "/products") window.scrollTo({ top: 0, behavior: "smooth" }) }} className="hover:text-[#47216B] transition-colors block">Cybersecurity & Digital Trust</Link></li>
            </ul>
          </div>

          {/* Column 4: SAY HELLO */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#47216B] mb-4">
                SAY HELLO
              </h3>
              <a
                href="mailto:hello@godigitify.com"
                className="text-2xl sm:text-3xl lg:text-[34px] font-serif font-normal text-[#47216B] underline underline-offset-8 decoration-1 hover:opacity-80 transition-opacity inline-block tracking-tight"
              >
                hello@godigitify.com
              </a>
            </div>

            {/* Sub-links & Copyright */}
            <div className="flex items-center flex-wrap gap-x-4 gap-y-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-gray-700 font-semibold pt-1">
              <Link href="/contact" className="hover:text-[#47216B] hover:underline transition-colors">
                PRIVACY POLICY
              </Link>
              <Link href="/contact" className="hover:text-[#47216B] hover:underline transition-colors">
                TERMS & CONDITIONS
              </Link>
              <span>COPYRIGHT 2026</span>
            </div>

            {/* Social Icons Row in Outline Style */}
            <div className="flex items-center gap-3 pt-2 text-gray-700">
              <a
                href="https://www.facebook.com/godigitify/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-all"
              >
                <FaFacebookF className="w-3 h-3" />
              </a>
              <a
                href="https://www.instagram.com/techlearnsofficial?stkn=MWJtZTFiY2RvMmp3OA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-all"
              >
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/company/godigitifyofficial/posts/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-all"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com/godigitify"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-all"
              >
                <FaXTwitter className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Logo Image with Re-triggering Ultra Slow Scroll Animation */}
        <div className="pt-2 sm:pt-4 border-t border-gray-200 flex items-center justify-center w-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.88 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 5.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[1400px] h-20 sm:h-36 md:h-48 lg:h-60 xl:h-72 flex items-center justify-center select-none will-change-transform"
          >
            <Image
              src="/logo/GodigitifyColoredLogo.png"
              alt="Godigitify"
              fill
              className="object-contain object-bottom"
              priority
            />
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
