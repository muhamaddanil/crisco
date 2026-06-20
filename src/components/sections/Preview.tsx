"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { previewFeatures } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";
import { staggerChildren, staggerItem, viewportStagger } from "@/animations";

export default function Preview() {
  return (
    <section className="bg-white py-16 px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <div className="max-w-[1392px] mx-auto flex items-center gap-16 max-lg:flex-col max-lg:gap-12">
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-16 min-w-0">
          <AnimatedSection direction="up">
            <h2 className="text-[52px] max-lg:text-[40px] max-md:text-[32px] font-medium leading-none tracking-[-2.6px] text-[#131313] max-w-[512px]">
              Complete Visibility Into Your Financial Operations.
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={viewportStagger}
            className="flex flex-col gap-8"
          >
            {previewFeatures.map((feature, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex flex-col gap-3"
              >
                <h3 className="text-[20px] leading-[28px] tracking-[-1px] text-[#131313]">
                  {feature.title}
                </h3>
                <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727]/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Dashboard Mockup */}
        <AnimatedSection direction="right" className="flex-1 min-w-0">
          <div className="relative bg-[#F4F4F4] border border-[#DADAD2] rounded-[48px] h-[655px] overflow-hidden max-md:h-[400px]">
            <Image
              src="/assets/images/hero-dashboard.png"
              alt="Crisco payment dashboard"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
