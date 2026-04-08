"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, ShieldCheck, Zap } from "lucide-react";

const slides = [
  {
    image: "/hero6.png",
    heading: "Innovating Global Solutions",
    subheading: "Empowering businesses with cutting-edge technology and strategic digital transformation.",
    icon: <Rocket className="text-cyan-400" />,
  },
  {
    image: "/hero1.png",
    heading: "Turning Vision Into Victories",
    subheading: "Our expert team transforms your most ambitious ideas into powerful, market-leading products.",
    icon: <Zap className="text-cyan-400" />,
  },
  {
    image: "/hero2.png",
    heading: "Quantum Leap To Success",
    subheading: "Accelerate your growth with scalable, secure, and future-ready software architectures.",
    icon: <ShieldCheck className="text-cyan-400" />,
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[750px] flex items-center overflow-hidden">
      {/* Background Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-transparent z-10" />
        </motion.div>
      </AnimatePresence>

      <div className="container mx-auto px-6 lg:px-12 relative z-20">
        <div className="max-w-4xl pt-40 md:pt-48 pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12"
            >
              {/* Badge */}
              <div className="inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
                <div className="p-1 rounded-full bg-cyan-400/20">
                   {slides[current].icon}
                </div>
                <span>Technovexa Solutions</span>
              </div>

              {/* Heading */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tighter drop-shadow-sm">
                {slides[current].heading}
              </h1>



            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
