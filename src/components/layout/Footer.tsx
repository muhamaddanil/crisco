"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/ui/Button";

const footerLinks = {
  Product: [
    "Pricing",
    "Global Routing",
    "Fraud Protection",
    "Subscriptions",
    "Changelog",
  ],
  Company: ["About Us", "Customers", "Careers", "Press"],
  Resources: [
    "Help Center",
    "Developer Docs",
    "API Reference",
    "System Status",
    "Guides",
  ],
  Legal: ["Privacy Policy", "Terms of Service", "Compliance"],
};

const socialLinks = [
  { label: "Facebook", href: "#", icon: "/assets/icons/facebook.svg" },
  { label: "Instagram", href: "#", icon: "/assets/icons/instagram.svg" },
  { label: "LinkedIn", href: "#", icon: "/assets/icons/linkedin.svg" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const overlayY = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <footer
      ref={ref}
      className="relative bg-[#FAFAFA] pt-[100px] pb-5 px-5 overflow-hidden"
    >
      {/* Background Overlay */}
      <motion.div
        style={{ y: overlayY, opacity: overlayOpacity }}
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[1190px] h-[459px] pointer-events-none"
      >
        <Image
          src="/assets/backgrounds/footer-overlay.svg"
          alt=""
          fill
          className="object-contain object-bottom"
          aria-hidden="true"
        />
      </motion.div>

      <div className="relative max-w-[1392px] mx-auto flex flex-col gap-[100px] items-center">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col gap-9 items-center max-w-[732px] text-center"
        >
          <div className="flex flex-col gap-7">
            <h2 className="text-[44px] max-md:text-[32px] font-medium leading-none tracking-[-2.2px] text-[#131313]">
              Ready to scale your global revenue?
            </h2>
            <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727] opacity-80 max-w-[492px] mx-auto">
              Join thousands of modern businesses that trust Crisco to power
              their financial operations and accelerate growth.
            </p>
          </div>

          {/* Email Form */}
          <div className="flex gap-2.5 w-full max-w-[492px]">
            <input
              type="email"
              placeholder="What's your work email?"
              className="flex-1 h-[58px] px-5 py-3.5 bg-white border border-[#DADAD2] rounded-[20px] text-[18px] leading-[26px] tracking-[-0.54px] text-[#131313] placeholder:text-[#131313]/50 outline-none focus:border-[#A6D616] transition-colors"
            />
            <Button variant="primary" size="md" className="rounded-[12px] h-[58px]">
              Get Started
            </Button>
          </div>
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="bg-white rounded-[24px] px-10 py-[60px] w-full flex flex-col gap-16"
        >
          {/* Top: Brand + Menu */}
          <div className="flex justify-between items-start gap-12 max-lg:flex-col">
            {/* Brand */}
            <div className="flex flex-col gap-6 max-w-[420px]">
              <Link href="/" className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Image
                    src="/assets/logos/logomark.svg"
                    alt="Crisco"
                    width={58}
                    height={29}
                    className="h-[29px] w-auto"
                  />
                </motion.div>
                <span className="font-semibold text-[24px] leading-none text-[#131313] tracking-[-1.2px] group-hover:text-[#A6D616] transition-colors duration-300">
                  Crisco Gateway
                </span>
              </Link>
              <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727] opacity-80">
                A complete payment infrastructure engineered for high-growth
                businesses. Process transactions securely, manage subscriptions,
                and scale globally with our unified API.
              </p>
            </div>

            {/* Menu Columns */}
            <div className="flex gap-16 justify-end max-lg:flex-wrap max-lg:gap-10">
              {Object.entries(footerLinks).map(([category, links], colIdx) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + colIdx * 0.06, duration: 0.5 }}
                  className="flex flex-col gap-6"
                >
                  <h4 className="font-semibold text-[14px] leading-[18px] tracking-[1.68px] uppercase text-[#131313]/60">
                    {category}
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {links.map((link) => (
                      <li key={link}>
                        <Link
                          href="#"
                          className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#131313] hover:text-[#A6D616] transition-colors duration-200 whitespace-nowrap"
                        >
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom: Divider + Copyright + Social */}
          <div className="flex flex-col gap-[17px]">
            {/* Divider */}
            <div className="relative h-px w-full">
              <Image
                src="/assets/icons/footer-border.svg"
                alt=""
                fill
                className="object-cover"
                aria-hidden="true"
              />
            </div>

            {/* Row */}
            <div className="flex items-center justify-between max-sm:flex-col max-sm:gap-4">
              <p className="text-[16px] leading-[24px] tracking-[-0.48px] text-[#131313] whitespace-nowrap">
                &copy; {new Date().getFullYear()} Crisco Gateway. All rights
                reserved.
              </p>

              {/* Social Icons */}
              <div className="flex gap-3.5 items-end">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.label}
                    className="relative size-6"
                  >
                    <Image
                      src={social.icon}
                      alt={social.label}
                      fill
                      className="object-contain"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
