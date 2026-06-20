"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { pricingPlans } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";
import Button from "@/components/ui/Button";
import { staggerChildren, staggerItemScale } from "@/animations";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-[120px] px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <div className="max-w-[1392px] mx-auto">
        <AnimatedSection direction="up" className="flex flex-col gap-16" amount={0.08}>
          {/* Heading */}
          <div className="text-center flex flex-col gap-8">
            <h2 className="text-[52px] max-lg:text-[40px] max-md:text-[32px] font-medium leading-none tracking-[-2.6px] text-[#131313]">
              Transparent pricing. Built to scale with you.
            </h2>
            <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727]/70">
              No hidden fees, no setup costs. Choose the plan that fits your
              business stage.
            </p>
          </div>

          {/* Pricing Cards */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px", amount: 0.05 }}
            className="flex items-center justify-center gap-8 max-lg:flex-col px-[120px] max-xl:px-0"
          >
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                variants={staggerItemScale}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 32px 64px -16px rgba(0,0,0,0.15)",
                  transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
                }}
                whileTap={{ y: 0, scale: 0.99 }}
                className={`relative flex flex-col gap-8 p-8 rounded-[24px] border w-full max-w-[363px] overflow-hidden transition-shadow ${
                  plan.popular
                    ? "bg-white border-[#DADAD2] shadow-lg"
                    : "bg-[#FAFAFA] border-[#DADAD2]"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute top-4 right-4 bg-[#131313] text-[#FAFAFA] text-[12px] leading-[1.5] tracking-[-0.36px] px-3 py-2 rounded-[40px] whitespace-nowrap"
                  >
                    Most popular
                  </motion.div>
                )}

                {/* Popular Plan Background Pattern */}
                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="absolute right-0 bottom-0 pointer-events-none"
                  >
                    <Image
                      src="/assets/backgrounds/pattern-pricing.svg"
                      alt=""
                      width={462}
                      height={662}
                      aria-hidden="true"
                    />
                  </motion.div>
                )}

                {/* Plan Header */}
                <div className="flex flex-col gap-[23px]">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-[24px] leading-[1.2] tracking-[-1.2px] text-[#131313]">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className="text-[52px] font-medium leading-none tracking-[-2.6px] text-[#131313]"
                      >
                        {plan.price}
                      </motion.span>
                      <span className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#131313]/70">
                        {plan.period}
                      </span>
                    </div>
                    <p className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#131313]/60">
                      {plan.description}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-[#DADAD2]" />

                  {/* Features */}
                  <ul className="flex flex-col gap-4">
                    {plan.features.map((feature, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + j * 0.06, duration: 0.4 }}
                        className="flex items-center gap-2"
                      >
                        <span className="flex items-center justify-center size-5 rounded-full border border-white/10 bg-[#A6D616]/10 flex-shrink-0">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M2.5 6L5 8.5L9.5 3.5"
                              stroke="#A6D616"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#131313]">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Button
                  variant={plan.popular ? "primary" : "dark"}
                  size="md"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
