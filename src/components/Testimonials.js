"use client";

import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Mike Hardson",
    title: "Project Manager",
    content: "Technovexa is a professional IT Company that always creates quality software for clients. Their team is extremely talented and dedicated to excellence.",
    image: "/about-4.jpg",
    rating: 5,
  },
  {
    name: "Fatema Saima",
    title: "UX / UI Designer",
    content: "Working with Technovexa Solutions has been a game changer for our project. Their expertise in modern technology stacks is truly impressive.",
    image: "/about-3.png",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#020617] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/30 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-purple-600/20 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative inline-block px-5 py-2 rounded-full font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
            style={{
              color: "#2F5D9B",
              border: "1.5px solid #2F5D9B",
              background: "#f0f9ff",
              marginBottom: 20,
            }}
          >
            Testimonials
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            What They Say <span className="text-cyan-500">About Company</span>
          </h2>
        </div>

        {/* Testimonials List */}
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className={`relative bg-[#0b1120] border border-white/5 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 ${
                idx % 2 === 0 ? "md:rounded-r-full" : "md:rounded-l-full md:flex-row-reverse"
              } shadow-2xl transition-all duration-500 group group-hover:border-cyan-500/30`}
            >
              {/* Text */}
              <div className="flex-1 space-y-4">
                <p className="text-slate-300 text-lg italic leading-relaxed font-light">
                  "{t.content}"
                </p>
                <div>
                   <h4 className="text-white text-xl font-bold tracking-tight">{t.name}</h4>
                   <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest">{t.title}</p>
                </div>
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#eab308" className="text-yellow-500" />
                  ))}
                </div>
              </div>

              {/* Profile Image */}
              <div className="relative flex-none">
                 <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-cyan-500/20 overflow-hidden ring-8 ring-white/5 group-hover:scale-110 transition-transform duration-700">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                 </div>
                 {/* Decorative Accent */}
                 <div className="absolute -bottom-2 -right-2 bg-cyan-500 p-3 rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <Star size={16} className="text-white" fill="currentColor" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
