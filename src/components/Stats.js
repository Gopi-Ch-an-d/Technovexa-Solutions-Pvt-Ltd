"use client";

import React from "react";
import { Users, LayoutGrid, Smile, Trophy } from "lucide-react";

const stats = [
  {
    icon: <Users className="w-8 h-8 text-purple-600" />,
    number: "100 +",
    label: "Team Member",
  },
  {
    icon: <LayoutGrid className="w-8 h-8 text-indigo-600" />,
    number: "400 +",
    label: "Total Project",
  },
  {
    icon: <Smile className="w-8 h-8 text-blue-600" />,
    number: "1500 +",
    label: "Happy Clients",
  },
  {
    icon: <Trophy className="w-8 h-8 text-pink-600" />,
    number: "100 +",
    label: "Awards Won",
  },
];

export default function Stats() {
  return (
    <section className="relative py-12 px-6">
      {/* Gradient Container */}
      <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-8 md:p-12 relative">
        {/* Animated Background SVG Pattern (Subtle) */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-lg transform transition-transform hover:-translate-y-2 duration-300"
            >
              <div className="mb-4 p-3 rounded-xl bg-slate-50">
                {stat.icon}
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">
                {stat.number}
              </h3>
              <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
