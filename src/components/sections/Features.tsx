"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { featureCards } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";
import { staggerChildren, staggerItemScale } from "@/animations";

const featureIcons: Record<string, React.ReactNode> = {
  cloud: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 19C4.015 19 2 16.985 2 14.5S4.015 10 6.5 10c.115 0 .23.008.342.024A5.5 5.5 0 0 1 17 8.5a5.5 5.5 0 0 1 .613 10.958" />
    </svg>
  ),
  cart: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  globe: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
};

function FeatureCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <motion.div
      variants={staggerItemScale}
      whileHover={{
        y: -4,
        scale: 1.01,
        boxShadow: "0 16px 32px -8px rgba(0,0,0,0.08)",
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="border border-[#DADAD2] rounded-[24px] p-6 flex flex-col gap-16 bg-white w-full transition-shadow cursor-default"
    >
      <div className="bg-[#F4F4F4] rounded-xl p-4 size-14 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-[24px] leading-[1.2] tracking-[-1.2px] text-[#131313]">
          {title}
        </h3>
        <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727] opacity-67 max-w-[390px]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  // Split cards: first 2 in col 1, last 2 in col 2
  const col1 = featureCards.slice(0, 2);
  const col2 = featureCards.slice(2, 4);

  return (
    <section id="features" className="bg-white pt-[120px] px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <div className="max-w-[1392px] mx-auto flex flex-col gap-[120px]">
        {/* Top Border */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="h-px bg-[#DADAD2] origin-left w-full"
        />

        <AnimatedSection direction="up" className="flex flex-col gap-16" amount={0.08}>
          {/* Heading */}
          <h2 className="text-[52px] max-lg:text-[40px] max-md:text-[32px] font-medium leading-none tracking-[-2.6px] text-[#131313] max-w-[737px]">
            Engineered for developers. Built for growing businesses.
          </h2>

          {/* Cards: asymmetrical layout */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px", amount: 0.05 }}
            className="flex gap-4 max-lg:flex-col"
          >
            {/* Big Feature Card */}
            <motion.div
              variants={staggerItemScale}
              whileHover={{
                y: -4,
                scale: 1.01,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="flex flex-row max-lg:flex-col"
            >
              <div
                className="bg-[#A6D616] border border-[#A6D616] rounded-[24px] p-6 flex flex-col justify-between min-h-[590px] h-full relative overflow-hidden w-[438px] max-lg:w-full flex-shrink-0 cursor-default"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 438 590' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'%3E%3Crect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/%3E%3Cdefs%3E%3CradialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-7.0436e-15 59 -43.8 3.6127e-15 219 0)'%3E%3Cstop stop-color='rgba(255,255,255,0.3)' offset='0.11881'/%3E%3Cstop stop-color='rgba(255,255,255,0)' offset='1'/%3E%3C/radialGradient%3E%3C/defs%3E%3C/svg%3E"), linear-gradient(90deg, #A6D616 0%, #A6D616 100%)`,
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -5 }}
                  className="bg-white/10 rounded-xl p-4 w-fit"
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <path d="M1 10h22" />
                  </svg>
                </motion.div>

                <div className="flex flex-col gap-[14px]">
                  <h3 className="text-[24px] leading-[1.2] tracking-[-1.2px] text-[#131313]">
                    Frictionless Checkout
                  </h3>
                  <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#131313] max-w-[390px]">
                    Crisco delivers a highly optimized payment experience
                    designed to maximize conversion rates, reduce cart
                    abandonment, and build customer trust from the very first
                    click.
                  </p>
                </div>

                {/* Background Logomark */}
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1, opacity: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  className="absolute right-4 top-4 opacity-20"
                >
                  <Image
                    src="/assets/logos/logomark.svg"
                    alt=""
                    width={310}
                    height={168}
                    aria-hidden="true"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column 1 */}
            <div className="flex flex-col gap-4 flex-1 min-w-0">
              {col1.map((card, i) => (
                <FeatureCard
                  key={i}
                  title={card.title}
                  description={card.description}
                  icon={featureIcons[card.icon] || featureIcons.cloud}
                />
              ))}
            </div>

            {/* Right Column 2 */}
            <div className="flex flex-col gap-4 flex-1 min-w-0 max-lg:hidden">
              {col2.map((card, i) => (
                <FeatureCard
                  key={i}
                  title={card.title}
                  description={card.description}
                  icon={featureIcons[card.icon] || featureIcons.cloud}
                />
              ))}
            </div>
          </motion.div>

          {/* Mobile: show col2 below col1 */}
          <div className="hidden max-lg:flex flex-col gap-4">
            {col2.map((card, i) => (
              <FeatureCard
                key={i}
                title={card.title}
                description={card.description}
                icon={featureIcons[card.icon] || featureIcons.cloud}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
