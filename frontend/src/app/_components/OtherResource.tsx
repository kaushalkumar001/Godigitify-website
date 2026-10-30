"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface ResourceCard {
  id: string;
  image: string;
  category: string;
  categoryIcon: React.ReactNode;
  badge?: string;
  title: string;
  href: string;
}

const DEFAULT_RESOURCES: ResourceCard[] = [
  {
    id: "platform",
    image: "/images/resources/resource-platform.jpg",
    category: "PRODUCT",
    badge: "FEATURED",
    categoryIcon: (
      <svg
        className="w-3.5 h-3.5 text-[#47216B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    ),
    title: "Godigitify Platform: scalable software & AI infrastructure",
    href: "/products",
  },
  {
    id: "report",
    image: "/images/resources/resource-report.jpg",
    category: "REPORT",
    categoryIcon: (
      <svg
        className="w-3.5 h-3.5 text-[#47216B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
        <path d="M18 14h-8" />
        <path d="M15 18h-5" />
        <path d="M10 6h8v4h-8V6Z" />
      </svg>
    ),
    title: "Enterprise Digital & AI Trends 2026",
    href: "/insights#report",
  },
  {
    id: "guide",
    image: "/images/resources/resource-guide.jpg",
    category: "GUIDE",
    categoryIcon: (
      <svg
        className="w-3.5 h-3.5 text-[#47216B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    ),
    title: "Godigitify AI: the enterprise engineering superpower",
    href: "/insights#guide",
  },
  {
    id: "article",
    image: "/images/resources/resource-article.jpg",
    category: "ARTICLE",
    categoryIcon: (
      <svg
        className="w-3.5 h-3.5 text-[#47216B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
    title: "What is Digital Brand Engineering™?",
    href: "/insights#article",
  },
];

interface OtherResourceProps {
  title?: string;
  resources?: ResourceCard[];
}

export default function OtherResource({
  title = "Additional resources",
  resources = DEFAULT_RESOURCES,
}: OtherResourceProps) {
  return (
    <section className="w-full bg-white text-gray-700 py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-20 xl:px-28 font-sans select-text antialiased border-t border-gray-200">
      <div className="max-w-[1360px] mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#47216B] mb-10 sm:mb-12">
          {title}
        </h2>

        {/* 4 Cards Grid with Static Neutral Layout (No Hover Card Shift or Zoom) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7">
          {resources.map((item) => (
            <div
              key={item.id}
              className="bg-[#FBFBFC] rounded-2xl overflow-hidden flex flex-col justify-between border border-gray-200"
            >
              {/* Card Image */}
              <Link
                href={item.href}
                className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100 block group"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="shrink-0">{item.categoryIcon}</span>
                    <span className="text-[11px] font-bold tracking-widest text-gray-700 uppercase">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="bg-[#47216B] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider ml-1">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-[19px] font-bold text-gray-900 mt-4 leading-snug">
                    <Link
                      href={item.href}
                      className="hover:text-[#47216B] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                </div>

                {/* Learn More Link */}
                <div className="pt-8">
                  <Link
                    href={item.href}
                    className="text-sm font-semibold text-[#47216B] underline underline-offset-4 decoration-[#47216B] decoration-1 hover:opacity-80 transition-opacity inline-block"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
