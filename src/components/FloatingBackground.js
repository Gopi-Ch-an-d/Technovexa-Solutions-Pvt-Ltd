"use client";

import React, { useEffect, useState, useMemo, memo } from "react";
import { motion } from "framer-motion";

const shapes = [
  { id: 1, type: "circle", size: 150, color: "rgba(34, 211, 238, 0.1)", duration: 20, delay: 0 },
  { id: 2, type: "diamond", size: 100, color: "rgba(47, 93, 155, 0.1)", duration: 25, delay: 2 },
  { id: 3, type: "circle", size: 80, color: "rgba(34, 211, 238, 0.15)", duration: 18, delay: 5 },
  { id: 4, type: "diamond", size: 120, color: "rgba(47, 93, 155, 0.08)", duration: 30, delay: 1 },
  { id: 5, type: "circle", size: 200, color: "rgba(34, 211, 238, 0.05)", duration: 35, delay: 8 },
];

function FloatingBackground() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Generate stable random positions for shapes
  // This prevents layout thrashing during parent re-renders (like scroll state updates)
  const shapesWithPos = useMemo(() => 
    shapes.map(s => ({
      ...s,
      left: `${(Math.random() * 90) + 5}%`, // Keep slightly away from extreme edges
      top: `${(Math.random() * 90) + 5}%`
    })), []);

  // Generate stable random positions for dots
  const dots = useMemo(() => 
    [...Array(20)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 5
    })), []);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {shapesWithPos.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{
            width: shape.size,
            height: shape.size,
            backgroundColor: shape.color,
            borderRadius: shape.type === "circle" ? "50%" : "20%",
            rotate: shape.type === "diamond" ? 45 : 0,
            left: shape.left,
            top: shape.top,
          }}
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -50, 50, 0],
            rotate: shape.type === "diamond" ? [45, 90, 45] : [0, 180, 360],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: "linear",
          }}
        />
      ))}
      
      {/* Subtle Light Particles */}
      {dots.map((dot) => (
        <motion.div
          key={`dot-${dot.id}`}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          style={{
            left: dot.left,
            top: dot.top,
          }}
          animate={{
            opacity: [0, 0.5, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}

export default memo(FloatingBackground);
