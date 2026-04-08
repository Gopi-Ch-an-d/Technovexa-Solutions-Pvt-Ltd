"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Spinner({ size = 24, color = "#2F5D9B", thickness = 4 }) {
  return (
    <div className="flex items-center justify-center p-2">
      <motion.div
        style={{
          width: size,
          height: size,
          border: `${thickness}px solid ${color}20`, // Translucent background
          borderTop: `${thickness}px solid ${color}`,
          borderRadius: "50%",
        }}
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
      />
    </div>
  );
}
