"use client"; // SectionHeader Component

import React, { useState, useEffect, useRef } from "react";

export default function SectionHeader({ title, subtitle, light = false }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div ref={ref} className="relative inline-block px-12 py-6 mb-12">
      {/* Top-Right Corner */}
      <div 
        className={`absolute top-0 right-0 border-t-4 border-r-4 border-blue-500 transition-all duration-1000 ease-out ${
          isVisible ? "w-24 h-24 opacity-100" : "w-0 h-0 opacity-0"
        }`}
      />
      
      {/* Bottom-Left Corner */}
      <div 
        className={`absolute bottom-0 left-0 border-b-4 border-l-4 border-blue-500 transition-all duration-1000 ease-out ${
          isVisible ? "w-24 h-24 opacity-100" : "w-0 h-0 opacity-0"
        }`}
      />

      {/* Content */}
      <div className="text-center">
        {subtitle && (
          <p className={`text-xs font-black tracking-[0.3em] uppercase mb-3 ${light ? "text-blue-200" : "text-slate-400"}`}>
            {subtitle}
          </p>
        )}
        <h2 className={`text-3xl md:text-4xl lg:text-4xl font-black tracking-tight leading-tight uppercase ${light ? "text-white" : "text-slate-800"}`}>
          {title}
        </h2>
      </div>
    </div>
  );
}
