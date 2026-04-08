"use client";

import { useState, useEffect, useRef, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const services = [
  {
    cat: "Engineering",
    name: "Web Development",
    desc: "Fast, responsive websites built for performance and scale.",
    icon: "💻",
    image: "/Web-Development.jpg",
    href: "/development",
    cardBg: "rgba(175,218,255,0.72)",
    cardBorder: "rgba(90,170,255,0.4)",
    cardShadow:
      "0 20px 60px rgba(60,150,255,0.22), inset 0 1px 0 rgba(255,255,255,0.6)",
    iconBg: "rgba(70,160,255,0.18)",
  },
  {
    cat: "Mobile",
    name: "Mobile Development",
    desc: "Native-feel experiences for perfectly crafted iOS & Android apps.",
    icon: "📱",
    image: "/mobile_dev.png",
    href: "/development",
    cardBg: "rgba(170,248,215,0.72)",
    cardBorder: "rgba(50,200,140,0.4)",
    cardShadow:
      "0 20px 60px rgba(40,190,130,0.22), inset 0 1px 0 rgba(255,255,255,0.6)",
    iconBg: "rgba(40,200,130,0.18)",
  },
  {
    cat: "Intelligence",
    name: "AI Solutions",
    desc: "Modern AI and machine learning models tailored to your data.",
    icon: "🤖",
    image: "/Ai-solutions.png",
    href: "/ai",
    cardBg: "rgba(255,205,165,0.72)",
    cardBorder: "rgba(255,160,80,0.4)",
    cardShadow:
      "0 20px 60px rgba(255,140,60,0.22), inset 0 1px 0 rgba(255,255,255,0.6)",
    iconBg: "rgba(255,150,60,0.18)",
  },
  {
    cat: "Infrastructure",
    name: "Cloud Services",
    desc: "Reliable, secure, and auto-scaling cloud infrastructure solutions.",
    icon: "☁️",
    image: "/cloud.jpg",
    href: "/cloud",
    cardBg: "rgba(215,180,255,0.72)",
    cardBorder: "rgba(155,80,255,0.4)",
    cardShadow:
      "0 20px 60px rgba(150,80,240,0.22), inset 0 1px 0 rgba(255,255,255,0.6)",
    iconBg: "rgba(155,70,255,0.18)",
  },
  {
    cat: "Management",
    name: "CRM Applications",
    desc: "Custom CRM systems to optimize your business and client relationships.",
    icon: "📊",
    image:
      "/CRM-Software.png",
    href: "/crm",
    cardBg: "rgba(255,225,155,0.72)",
    cardBorder: "rgba(220,165,40,0.4)",
    cardShadow:
      "0 20px 60px rgba(210,155,30,0.22), inset 0 1px 0 rgba(255,255,255,0.6)",
    iconBg: "rgba(215,160,30,0.18)",
  },
];

const TOTAL = services.length;
const INTERVAL = 4000; // Longer interval for smoother carousel

const shadeVariants = {
  initial: { x: "-100%" },
  animate: (i) => ({
    x: "100%",
    transition: {
      duration: 1.2,
      delay: i * 0.15,
      ease: [0.645, 0.045, 0.355, 1],
    },
  }),
};

const contentRevealVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, delay: 0.8, ease: "easeOut" },
  },
};

// Isolated Progress Dot Component to avoid re-rendering entire carousel
const NavDot = ({ isActive, onClick, activeId }) => {
  const [localProgress, setLocalProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setLocalProgress(0);
      return;
    }

    const start = Date.now();
    const timer = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / INTERVAL) * 100, 100);
      setLocalProgress(pct);
    }, 40); // 40ms = 25fps, smoother but less CPU intensive

    return () => clearInterval(timer);
  }, [isActive, activeId]); // Re-run when activeId changes to reset timer

  return (
    <button
      onClick={onClick}
      style={{
        width: isActive ? 30 : 8,
        height: 8,
        borderRadius: 100,
        border: "none",
        background: isActive ? "#2F5D9B" : "rgba(0,0,0,0.12)",
        cursor: "pointer",
        padding: 0,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.34,1.2,0.64,1)",
      }}
    >
      {isActive && (
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: `${localProgress}%`,
            background: "rgba(255,255,255,0.5)",
            borderRadius: 100,
            transition: "width 0.05s linear",
          }}
        />
      )}
    </button>
  );
};

// Memoized Service Card to prevent redundant re-renders
const ServiceCard = memo(({ svc, i, active, goTo }) => {
  const diff = (i - active + TOTAL) % TOTAL;
  const rel = diff > TOTAL / 2 ? diff - TOTAL : diff;

  const map = {
    0: { tx: 0, tz: 0, ry: 0, scale: 1.0, opacity: 1, zi: 10, blur: 0 },
    1: {
      tx: 190,
      tz: -80,
      ry: -38,
      scale: 0.82,
      opacity: 0.85,
      zi: 6,
      blur: 0,
    },
    "-1": {
      tx: -190,
      tz: -80,
      ry: 38,
      scale: 0.82,
      opacity: 0.85,
      zi: 6,
      blur: 0,
    },
    2: {
      tx: 350,
      tz: -180,
      ry: -52,
      scale: 0.7,
      opacity: 0.35,
      zi: 3,
      blur: 1,
    },
    "-2": {
      tx: -350,
      tz: -180,
      ry: 52,
      scale: 0.7,
      opacity: 0.35,
      zi: 3,
      blur: 1,
    },
  };

  const l = map[String(rel)] ?? {
    tx: rel > 0 ? 550 : -550,
    tz: -300,
    ry: rel > 0 ? -60 : 60,
    scale: 0.5,
    opacity: 0,
    zi: 0,
    blur: 2,
  };

  const isActive = i === active;

  return (
    <div
      onClick={() => !isActive && goTo(i)}
      style={{
        position: "absolute",
        width: 250,
        minHeight: 330,
        borderRadius: 26,
        padding: "24px",
        background: svc.cardBg,
        border: `1px solid ${isActive ? svc.cardBorder : "rgba(255,255,255,0.2)"}`,
        boxShadow: isActive ? svc.cardShadow : "0 8px 30px rgba(0,0,0,0.05)",
        backdropFilter: isActive ? "blur(12px)" : "blur(4px)", // Reduced blur radius for performance
        WebkitBackdropFilter: isActive ? "blur(12px)" : "blur(4px)",
        cursor: isActive ? "default" : "pointer",
        userSelect: "none",
        transformStyle: "preserve-3d",
        transform: `translateX(${l.tx}px) translateZ(${l.tz}px) rotateY(${l.ry}deg) scale(${l.scale})`,
        opacity: l.opacity,
        zIndex: l.zi,
        filter: l.blur ? `blur(${l.blur}px)` : "none",
        transition:
          "transform 0.7s cubic-bezier(0.34,1.1,0.64,1), opacity 0.7s ease, backdrop-filter 0.5s ease",
      }}
    >
      <div
        style={{
          width: "100%",
          height: 140,
          borderRadius: 16,
          overflow: "hidden",
          position: "relative",
          marginBottom: 18,
          background: "rgba(0,0,0,0.05)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none z-20">
          {[0, 1, 2].map((k) => (
            <motion.div
              key={k}
              custom={k}
              variants={shadeVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className={`absolute inset-0 ${k === 0 ? "bg-cyan-500/20" : k === 1 ? "bg-orange-500/20" : "bg-white"}`}
            />
          ))}
        </div>
        <motion.img
          variants={contentRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src={svc.image}
          alt={svc.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      {!isActive && (
        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(60,60,80,0.4)",
            marginBottom: 5,
          }}
        >
          {svc.cat}
        </div>
      )}
      <div
        style={{
          fontSize: 21,
          fontWeight: 800,
          color: "#1a1a2e",
          letterSpacing: "-0.01em",
          lineHeight: 1.1,
        }}
      >
        {svc.name}
      </div>
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                fontSize: 13,
                color: "#556",
                lineHeight: 1.6,
                fontWeight: 400,
                margin: "14px 0 22px",
              }}
            >
              {svc.desc}
            </p>
            <Link href={svc.href || "#"}>
              <button
                className="svc-btn"
                style={{
                  background: "#f07020",
                  color: "#fff",
                  border: "none",
                  borderRadius: 100,
                  padding: "10px 28px",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                Explore
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

ServiceCard.displayName = "ServiceCard";

export default function Services() {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);
  const touchStartX = useRef(0);

  const startAutoPlay = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % TOTAL);
    }, INTERVAL);
  }, []);

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(timerRef.current);
  }, [startAutoPlay]);

  const goTo = useCallback(
    (i) => {
      setActive(i);
      startAutoPlay();
    },
    [startAutoPlay],
  );

  return (
    <>
      <style>{`.svc-btn:hover { background: #d95e10 !important; transform: scale(1.05); }`}</style>

      <section
        className="svc-section"
        style={{
          position: "relative",
          padding: "80px 24px 100px",
          textAlign: "center",
          overflow: "hidden",
          minHeight: 820,
          background:
            "linear-gradient(135deg, #dde8f0 0%, #e8f2f8 50%, #d8eaf5 100%)",
        }}
      >
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {[
            {
              w: 500,
              h: 500,
              bg: "rgba(255,150,60,0.15)",
              top: -140,
              left: -140,
            },
            {
              w: 460,
              h: 460,
              bg: "rgba(80,170,255,0.15)",
              top: -100,
              right: -120,
            },
            {
              w: 350,
              h: 350,
              bg: "rgba(120,220,170,0.1)",
              bottom: -40,
              left: "35%",
            },
          ].map((b, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                borderRadius: "50%",
                filter: "blur(90px)",
                width: b.w,
                height: b.h,
                background: b.bg,
                top: b.top,
                left: b.left,
                right: b.right,
                bottom: b.bottom,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative inline-block px-5 py-2 rounded-full font-semibold text-sm uppercase tracking-widest mb-4 transition-all duration-300 hover:scale-105"
          style={{
            zIndex: 2,
            color: "#2F5D9B",
            border: "1.5px solid #2F5D9B",
            background: "#f0f9ff",
            marginBottom: 20,
          }}
        >
          Our Services
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{
            position: "relative",
            zIndex: 2,
            fontSize: "clamp(32px, 4.5vw, 54px)",
            fontWeight: 800,
            color: "#1a1a2e",
            margin: "0 0 60px",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Services We <span style={{ color: "#f07020" }}>Of</span>
          <span style={{ color: "#3b9ef5" }}>fer</span>
        </motion.h2>

        <div
          style={{
            perspective: "1400px",
            position: "relative",
            height: 480,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50)
              goTo((active + (dx < 0 ? 1 : -1) + TOTAL) % TOTAL);
          }}
        >
          {services.map((svc, i) => (
            <ServiceCard key={i} svc={svc} i={i} active={active} goTo={goTo} />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 40,
            position: "relative",
            zIndex: 10,
          }}
        >
          {services.map((_, i) => (
            <NavDot
              key={i}
              isActive={i === active}
              activeId={active}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
