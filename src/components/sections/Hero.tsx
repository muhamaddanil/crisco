"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3]);
  const patternRotate = useTransform(scrollYProgress, [0, 1], [-90, 0]);
  const patternOpacity = useTransform(scrollYProgress, [0, 0.5], [0.7, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-white overflow-hidden pt-[98px] min-h-screen flex flex-col"
    >
      <div className="flex-1 flex flex-col items-center px-[60px] max-lg:px-8 max-md:px-5 pt-12 pb-0">
        {/* Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12, delayChildren: 0.2 },
            },
          }}
          className="flex flex-col items-center text-center max-w-[976px] w-full"
        >
          {/* Trust Label */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.96 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
              },
            }}
            className="flex items-center gap-3 mb-4"
          >
            <StarRating />
            <span className="font-semibold text-[14px] leading-[18px] tracking-[1.68px] uppercase text-[#131313]/70 whitespace-nowrap">
              Trusted by 10,000+ modern businesses
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
              },
            }}
            className="text-[56px] max-md:text-[40px] max-sm:text-[32px] font-medium leading-none tracking-[-5px] text-[#131313] mb-6"
          >
            Upgrade your checkout experience{" "}
            <span className="italic text-[#A6D616]">Effortlessly</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] },
              },
            }}
            className="text-[20px] leading-[28px] tracking-[-1px] text-[#272727] max-w-[742px] mb-8"
          >
            The modern standard for online payments. Accept funds, send payouts,
            and manage your financial operations with absolute confidence.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] },
              },
            }}
            className="flex gap-4"
          >
            <Button variant="primary" size="md">
              Create Account
            </Button>
            <Button variant="ghost" size="md">
              View API
            </Button>
          </motion.div>
        </motion.div>

        {/* Hero Image — parallax */}
        <motion.div
          style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
          className="relative w-full max-w-[702px] mt-10 mb-0 will-change-transform"
        >
          <Image
            src="/assets/images/hero-dashboard.png"
            alt="Crisco payment dashboard interface"
            width={702}
            height={771}
            className="w-full h-auto"
            priority
          />
        </motion.div>
      </div>

      {/* Background Pattern — slow drift */}
      <motion.div
        style={{ rotate: patternRotate, opacity: patternOpacity }}
        className="absolute left-[-147px] top-[98px] size-[1806px] pointer-events-none"
      >
        <div className="-scale-y-100 w-full h-full">
          <Image
            src="/assets/backgrounds/pattern.svg"
            alt=""
            width={1802}
            height={2006}
            className="w-full h-full"
            aria-hidden="true"
          />
        </div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-[257px] bg-gradient-to-b from-transparent to-white pointer-events-none" />
    </section>
  );
}
