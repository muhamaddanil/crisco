"use client";

import { motion } from "framer-motion";
import { steps } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";
import { staggerChildren, staggerItemScale, cardHover } from "@/animations";

export default function Steps() {
  return (
    <section id="developers" className="bg-white py-[120px] px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <div className="max-w-[1392px] mx-auto">
        <AnimatedSection direction="up" className="flex flex-col gap-16 items-center" amount={0.08}>
          {/* Heading */}
          <h2 className="text-[36px] max-md:text-[28px] leading-none tracking-[-1.8px] text-[#131313] text-center max-w-[915px]">
            Start processing payments in minutes, not months. Clean APIs,
            robust documentation, zero stress.
          </h2>

          {/* Steps */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px", amount: 0.05 }}
            className="flex items-start gap-5 max-lg:flex-col w-full"
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={staggerItemScale}
                {...cardHover}
                className="flex-1 flex flex-col gap-10 bg-white border border-transparent hover:border-[#DADAD2] px-6 py-8 rounded-[24px] transition-colors duration-300 cursor-default"
              >
                <motion.span
                  whileHover={{ scale: 1.05, color: "#93bf14" }}
                  className="text-[20px] font-bold leading-[28px] tracking-[-1px] text-[#A6D616]"
                >
                  {step.number}
                </motion.span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[24px] leading-[1.2] tracking-[-1.2px] text-[#131313]">
                    {step.title}
                  </h3>
                  <p className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#131313]/80">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
