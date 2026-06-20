"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Mercury", width: "w-[120px]" },
  { name: "Linear", width: "w-[100px]" },
  { name: "Framer", width: "w-[115px]" },
  { name: "Vercel", width: "w-[148px]" },
  { name: "Stripe", width: "w-[72px]" },
  { name: "Notion", width: "w-[130px]" },
  { name: "Arc", width: "w-[120px]" },
];

export default function Partners() {
  return (
    <section className="bg-white pt-16 px-10 overflow-hidden">
      <div className="relative max-w-[1392px] mx-auto">
        {/* Logos Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-center gap-[100px] max-lg:gap-12 max-md:gap-6 max-md:flex-wrap"
        >
          {partners.map((partner) => (
            <div
              key={partner.name}
              className={`${partner.width} h-7 flex items-center justify-center shrink-0 opacity-40 hover:opacity-80 transition-opacity duration-300`}
            >
              <span className="text-[#131313] font-bold text-[20px] tracking-[-1px] leading-none select-none">
                {partner.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Left Fade Gradient */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[34px] w-[200px] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Right Fade Gradient */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 h-[34px] w-[200px] pointer-events-none"
          style={{
            background:
              "linear-gradient(270deg, #FFFFFF 0%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>
    </section>
  );
}
