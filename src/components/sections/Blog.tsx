"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data";
import AnimatedSection from "@/components/common/AnimatedSection";
import { staggerChildren, staggerItemScale } from "@/animations";

export default function Blog() {
  return (
    <section className="bg-white py-[120px] px-[60px] max-lg:px-8 max-md:px-5 overflow-hidden">
      <div className="max-w-[1392px] mx-auto">
        <AnimatedSection direction="up" className="flex flex-col gap-16" amount={0.08}>
          {/* Heading */}
          <h2 className="text-[52px] max-lg:text-[40px] max-md:text-[32px] font-medium leading-none tracking-[-2.6px] text-[#131313] text-center">
            Latest news and industry insights.
          </h2>

          {/* Blog Cards */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px", amount: 0.05 }}
            className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-8"
          >
            {blogPosts.map((post, i) => (
              <motion.article
                key={i}
                variants={staggerItemScale}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 24px 48px -12px rgba(0,0,0,0.12)",
                  transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
                }}
                className="flex flex-col rounded-[24px] overflow-hidden border border-[#DADAD2] bg-white transition-shadow group cursor-pointer"
              >
                {/* Image — zoom on hover */}
                <div className="relative h-[240px] overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-4 p-6 flex-1">
                  <motion.span
                    whileHover={{ x: 3 }}
                    className="text-[14px] font-semibold leading-[18px] tracking-[1.68px] uppercase text-[#A6D616]"
                  >
                    {post.category}
                  </motion.span>
                  <h3 className="text-[24px] leading-[1.2] tracking-[-1.2px] text-[#131313] group-hover:text-[#A6D616] transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-[18px] leading-[26px] tracking-[-0.54px] text-[#272727]/70 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[14px] leading-[22px] tracking-[-0.42px] text-[#131313]/60">
                      {post.author}
                    </span>
                    <div className="flex gap-3 text-[14px] leading-[22px] tracking-[-0.42px] text-[#131313]/40">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <Link
                    href={post.href}
                    className="text-[18px] font-medium leading-[26px] tracking-[-0.54px] text-[#131313] hover:text-[#A6D616] transition-colors mt-2"
                  >
                    Read more →
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
