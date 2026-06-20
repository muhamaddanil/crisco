"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { testimonials } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";
import StarRating from "@/components/ui/StarRating";
import { staggerChildren, staggerItemScale } from "@/animations";

export default function Reviews() {
  return (
    <section className="bg-white py-[120px] px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <div className="max-w-[1392px] mx-auto">
        <AnimatedSection direction="up" className="flex flex-col gap-16" amount={0.08}>
          {/* Heading Row */}
          <div className="flex justify-between items-start gap-8 max-lg:flex-col">
            <h2 className="text-[52px] max-lg:text-[40px] max-md:text-[32px] font-medium leading-none tracking-[-2.6px] text-[#131313] max-w-[668px]">
              Trusted by innovative teams worldwide.
            </h2>
            <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727]/70 text-right max-w-[496px] max-lg:text-left">
              See how fast-growing startups and established enterprises use
              Crisco to scale their revenue, increase conversions, and simplify
              their financial operations.
            </p>
          </div>

          {/* Testimonial Cards */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px", amount: 0.05 }}
            className="grid grid-cols-3 max-lg:grid-cols-1 gap-8"
          >
            {testimonials.map((testimonial, i) => {
              if (testimonial.type === "video") {
                return (
                  <motion.div
                    key={i}
                    variants={staggerItemScale}
                    whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
                    className="relative h-[422px] rounded-[24px] overflow-hidden group cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={testimonial.videoSrc || testimonial.avatar}
                        alt="Video testimonial"
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </motion.div>
                    {/* Play Button — pulse */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        whileHover={{ scale: 1.2 }}
                        className="size-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:bg-white group-hover:shadow-xl transition-all"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5 2.5L17.5 10L5 17.5V2.5Z"
                            fill="#131313"
                          />
                        </svg>
                      </motion.div>
                    </div>
                    {/* Stars overlay */}
                    <div className="absolute bottom-8 left-8">
                      <StarRating />
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={i}
                  variants={staggerItemScale}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                    boxShadow: "0 20px 40px -12px rgba(0,0,0,0.1)",
                    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
                  }}
                  className="border border-[#DADAD2] bg-white rounded-[24px] p-6 flex flex-col justify-between h-[422px] transition-shadow cursor-default"
                >
                  <div className="flex flex-col gap-[30px]">
                    <StarRating />
                    <p className="text-[20px] italic leading-[28px] tracking-[-1px] text-[#131313]">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>

                  <div>
                    <div className="h-px bg-[#DADAD2] mb-4" />
                    <div className="flex items-center gap-[18px]">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className="relative size-[50px] rounded-full overflow-hidden flex-shrink-0"
                      >
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          fill
                          sizes="50px"
                          className="object-cover"
                        />
                      </motion.div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[20px] leading-[28px] tracking-[-1px] text-[#131313]">
                          {testimonial.name}
                        </span>
                        <span className="text-[14px] font-semibold leading-[18px] tracking-[1.68px] uppercase text-[#131313]/60">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
