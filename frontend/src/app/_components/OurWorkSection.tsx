'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CircularCarousel from './CircularCarousel';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const items = [
  { src: 'https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ3LErQvWUvbBYEfKmQWzIrua4ATsLn1iNx0dg', alt: 'Mist drifting through a valley', title: 'Valley', subtitle: 'Landscape' },
  { src: 'https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPsp58NLk0BUSuY6KXLWjdAGvzMlQENytr2FO', alt: 'A studio portrait', title: 'Portrait', subtitle: 'Studio' },
  { src: 'https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQzj7tVaikeIFQWX3opVAGSadB5ZDwgNO2HJrq', alt: 'Glass towers from street level', title: 'Towers', subtitle: 'Architecture' },
    { src: 'https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQKGXzaOg1B8UqHLNFGThifuOtnRc2ovQI9PXm', alt: 'Mist drifting through a valley', title: 'Valley', subtitle: 'Landscape' },
  { src: 'https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQK3Wvppg1B8UqHLNFGThifuOtnRc2ovQI9PXm', alt: 'A studio portrait', title: 'Portrait', subtitle: 'Studio' }
];

export default function OurWorkSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.1 });

  return (
    <section
      id="our-work"
      className="relative w-full bg-gradient-to-b from-[#47216B] to-[#2c1442] pt-20 pb-24 overflow-hidden flex flex-col items-center justify-center scroll-mt-20"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading & Subheading */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center mb-12 text-center z-10 relative"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-tight uppercase text-white bg-gradient-to-r from-[#47216B] to-purple-600 px-8 py-2 rounded-xl inline-block w-fit shadow-lg">
            Our Work
          </h2>
          <p className="mt-4 max-w-2xl text-white/80 text-base md:text-lg">
            Explore some of the high-converting digital experiences we've crafted for our clients.
          </p>
        </motion.div>
        
        {/* Carousel Container */}
        <motion.div 
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[550px] relative"
        >
          {isInView && (
            <CircularCarousel
              key={isInView ? 'in-view' : 'out-of-view'}
            items={items}
            preset="cylinder"
            intro="assemble"
            cardWidth={900}
            aspectRatio={1.75}
            speed={14}
            captions={false}
            gap={32}
            tilt={-5}
            curve={1}
            perspective={2500}
            autoplay="drift"
            interval={3}
            direction="left"
            momentum={0.6}
            snap
            pauseOnHover={false}
            focusOnClick
            draggable
            parallax={0.3}
            stretch={0.5}
            fadeColor="#47216B"
            depthFade={0.55}
            innerShade={0.6}
            cornerRadius={12}
            />
          )}
        </motion.div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#EDE6FA] text-[#47216B] font-semibold text-base px-7 py-4 transition-colors"
          >
            See all our work
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
