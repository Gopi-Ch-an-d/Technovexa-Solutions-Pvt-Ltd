"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Spinner from "@/components/Spinner";

export default function Loading() {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
      >
        <div className="relative flex flex-col items-center">
          {/* Main Logo Spinner */}
          <div className="relative mb-8">
            <Spinner size={80} thickness={6} color="#2F5D9B" />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                repeatType: "reverse",
              }}
            >
              <img
                src="/Technovexa-logo2.jpg"
                alt="Loading..."
                className="h-10 w-auto object-contain grayscale opacity-50"
              />
            </motion.div>
          </div>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-bold tracking-[0.2em] text-[#2F5D9B] uppercase"
          >
            Technovexa
          </motion.p>
          
          <motion.div
            className="mt-4 flex gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-1 w-1 rounded-full bg-[#06B6D4]"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
