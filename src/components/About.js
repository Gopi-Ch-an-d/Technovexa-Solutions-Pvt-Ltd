"use client";

import React from "react";
import { ChevronRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// Inline SectionHeader replacement
function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="mb-4">
        <span
          className="inline-block px-5 py-2 rounded-full font-semibold text-sm uppercase tracking-widest"
          style={{
            color: "#2F5D9B",
            border: "1.5px solid #2F5D9B",
            background: "#f0f9ff",
          }}
        >
          {title}
        </span>
      </div>
      <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">
        {subtitle}
      </h2>
    </div>
  );
}

const shadeVariants = {
  initial: { x: "-100%" },
  animate: (i) => ({
    x: "100%",
    transition: {
      duration: 1.2,
      delay: i * 0.15,
      ease: [0.645, 0.045, 0.355, 1], // easeInOutQuart
    },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.8, // Wait for shades to mostly pass
      ease: "easeOut",
    },
  },
};

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT: Image collage with SHADES ANIMATION */}
          <div className="relative h-[520px] overflow-hidden rounded-2xl">
            {/* SHADES OVERLAY - Specific to Images */}
            <div className="absolute inset-0 pointer-events-none z-50">
              <motion.div
                custom={0}
                variants={shadeVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="absolute inset-0 bg-cyan-500/20"
              />
              <motion.div
                custom={1}
                variants={shadeVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="absolute inset-0 bg-orange-500/20"
              />
              <motion.div
                custom={2}
                variants={shadeVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="absolute inset-0 bg-white"
              />
            </div>

            {/* Content to Reveal (Images) */}
            <motion.div
              variants={contentVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="w-full h-full relative"
            >
              {/* Main large image (top-left) */}
              <div
                className="absolute rounded-2xl overflow-hidden shadow-xl"
                style={{
                  left: "80px",
                  top: "0px",
                  width: "280px",
                  height: "300px",
                }}
              >
                <img
                  src="/about-4.jpg"
                  alt="Team meeting"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Second image (bottom-right, overlapping) */}
              <div
                className="absolute rounded-2xl overflow-hidden shadow-xl border-4 border-white"
                style={{
                  right: "30px",
                  bottom: "0px",
                  width: "280px",
                  height: "300px",
                  zIndex: 10,
                }}
              >
                <img
                  src="/about-3.png"
                  alt="Professional working"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Text content (No shades here) */}
          <div className="flex flex-col items-start">
            <SectionHeader
              title="About Our Company"
              subtitle="A Glimpse of Our Potential Towards Clients and Customers"
            />
            <p className="text-base text-slate-600 mb-8 leading-relaxed max-w-xl">
              Technovexa Solutions Pvt Ltd is a premier technology consulting
              and services firm committed to driving digital transformation. We
              blend creativity with technical excellence to solve complex
              business challenges.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Customer-Centric Approach",
                "Cutting-Edge Technology Stack",
                "Proven Track Record of Excellence",
                "Future-Ready Scalable Solutions",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center space-x-3 text-slate-700"
                >
                  <ChevronRight className="text-cyan-500 w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <button
              className="flex items-center gap-2 px-8 py-4 font-bold text-white uppercase tracking-widest text-sm transition-all"
              style={{ background: "#06b6d4", borderRadius: "2px" }}
            >
              Read More
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
