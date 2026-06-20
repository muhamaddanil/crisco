"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { aboutSlides } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";

function StatCounter({ value, label, index }: { value: string; label: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col gap-3"
    >
      <span className="text-[44px] max-md:text-[32px] font-medium leading-none tracking-[-2.2px] text-[#131313]">
        {value}
      </span>
      <span className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#272727]/70">
        {label}
      </span>
    </motion.div>
  );
}

export default function About() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageParallax = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const goNext = () => setCurrent((prev) => (prev + 1) % aboutSlides.length);
  const goPrev = () =>
    setCurrent(
      (prev) => (prev - 1 + aboutSlides.length) % aboutSlides.length
    );

  const slide = aboutSlides[current];

  return (
    <section ref={sectionRef} id="solutions" className="bg-white py-[120px] px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <AnimatedSection direction="up" className="flex flex-col items-center gap-16">
        {/* Heading */}
        <h2 className="text-[52px] max-lg:text-[40px] max-md:text-[32px] font-medium leading-none tracking-[-2.6px] text-[#131313] text-center max-w-[778px]">
          Discover payment solutions tailored for your industry.
        </h2>

        {/* Carousel */}
        <div className="relative w-full max-w-[1392px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 80, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -80, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex gap-10 items-center bg-[#FAFAFA] rounded-[24px] p-8 overflow-hidden max-md:flex-col"
            >
              {/* Image — parallax */}
              <motion.div
                style={{ y: imageParallax }}
                className="relative w-[438px] h-[384px] rounded-[24px] overflow-hidden shrink-0 max-md:w-full max-md:h-[280px]"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 438px"
                  className="object-cover"
                />
              </motion.div>

              {/* Content */}
              <motion.div
                key={`content-${current}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col gap-3 py-[18px] max-w-[438px]"
              >
                <h3 className="text-[24px] leading-[1.2] tracking-[-1.2px] text-[#131313]">
                  {slide.title}
                </h3>
                <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727]/70 max-w-[369px]">
                  {slide.description}
                </p>
                <div className="flex gap-12 mt-6">
                  {slide.stats.map((stat, idx) => (
                    <StatCounter key={stat.label} value={stat.value} label={stat.label} index={idx} />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={goPrev}
            className="absolute left-[-60px] top-1/2 -translate-y-1/2 size-12 rounded-full border border-[#DADAD2] bg-white flex items-center justify-center hover:border-[#A6D616] transition-colors max-lg:hidden"
            aria-label="Previous slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#131313" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={goNext}
            className="absolute right-[-60px] top-1/2 -translate-y-1/2 size-12 rounded-full border border-[#A6D616] bg-[#A6D616] flex items-center justify-center hover:bg-[#93BF14] transition-colors max-lg:hidden"
            aria-label="Next slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="#131313" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-1">
          {aboutSlides.map((_, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.3 }}
              onClick={() => setCurrent(i)}
              className={`size-[7px] rounded-full transition-colors ${
                i === current ? "bg-[#A6D616]" : "bg-[#DADAD2]"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
