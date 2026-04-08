"use client";

import { useEffect, useRef, useState } from "react";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Rocket,
  ShieldCheck,
  Users,
  Target,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const montserrat = Montserrat({ subsets: ["latin"] });

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "#", dropdown: true },
  { name: "Contact Us", href: "/#contact" },
];

/* ─────────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-anim]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

/* ─────────────────────────────────────────────
   Counter hook
───────────────────────────────────────────── */
function useCounterAnimation(target, suffix, triggered) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    const duration = 2000;
    const fps = 60;
    const increment = target / (duration / (1000 / fps));
    let current = 0;
    const id = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(id);
      } else {
        setValue(Math.floor(current));
      }
    }, 1000 / fps);
    return () => clearInterval(id);
  }, [triggered, target]);
  return triggered && value === target ? `${target}${suffix}` : value;
}

/* ─────────────────────────────────────────────
   StatItem Component
───────────────────────────────────────────── */
function StatItem({ val, label, triggered }) {
  const target = parseInt(val);
  const suffix = val.replace(/[0-9]/g, "");
  const display = useCounterAnimation(target, suffix, triggered);

  return (
    <div className="space-y-2">
      <p className="text-3xl md:text-5xl font-black text-white">{display}</p>
      <p className="text-cyan-100 font-bold uppercase tracking-widest text-[10px] md:text-xs">
        {label}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FeatureCard Component
───────────────────────────────────────────── */
function FeatureCard({ title, desc, icon: Icon, color, anim, delay }) {
  const colorMap = {
    cyan: "bg-cyan-100 text-cyan-600 hover:bg-cyan-600 hover:text-white",
    blue: "bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white",
    orange: "bg-orange-100 text-orange-600 hover:bg-orange-600 hover:text-white",
  };

  const borderMap = {
    cyan: "hover:border-cyan-400",
    blue: "hover:border-blue-400",
    orange: "hover:border-orange-400",
  };

  return (
    <div
      data-anim={anim}
      style={{ transitionDelay: `${delay}ms` }}
      className={`group anim-card bg-slate-50 p-8 rounded-[40px_4px_40px_4px] hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 cursor-pointer border border-transparent ${borderMap[color]}`}
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-8 transform group-hover:rotate-12 transition-all ${colorMap[color]}`}>
        <Icon size={28} />
      </div>
      <h4 className="text-xl font-black mb-4 text-slate-900 group-hover:text-[#2F5D9B] transition-colors">{title}</h4>
      <p className="text-slate-500 leading-relaxed text-sm">
        {desc}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────── */
export default function AboutPage() {
  useScrollReveal();

  /* Stats counter trigger */
  const statsRef = useRef(null);
  const [statsTriggered, setStatsTriggered] = useState(false);
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsTriggered(true); },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <main className={`${montserrat.className} bg-white text-slate-900 overflow-x-hidden`}>
      <Navbar scrolled={true} navLinks={navLinks} />

      <style>{`
        [data-anim] {
          opacity: 0;
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        [data-anim="left"]  { transform: translateX(-60px); }
        [data-anim="right"] { transform: translateX(60px); }
        [data-anim="up"]    { transform: translateY(60px); }
        [data-anim="zoom"]  { transform: scale(0.65); }
        [data-anim].revealed { opacity: 1 !important; transform: none !important; }
      `}</style>

      {/* --- HERO --- */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/custom.png"
            alt="Office Workspace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div data-anim="up">
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight uppercase">
              About <span className="text-[#06b6d4]">Us</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#2F5D9B] mx-auto mt-6 rounded-full" />
          </div>
        </div>
      </section>

      {/* --- OUR STORY --- */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8" data-anim="left">
              <div className="space-y-4">
                <span className="text-[#2F5D9B] font-bold uppercase tracking-widest text-xs">
                  Who We Are
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-[#2F5D9B] leading-tight">
                  Technovexa Solutions <br />
                  <span className="text-[#06b6d4]">Private Limited</span>
                </h2>
              </div>
              <p className="text-slate-500 text-base leading-relaxed max-w-xl">
                Starting our journey in 2015, we have consistently pushed the
                boundaries of innovation. From a boutique consulting firm to a
                global technology partner, our path has been defined by client
                success and technical integrity.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
                {[
                  "Global Delivery Model",
                  "Expert Engineering Team",
                  "Agile Product Lifecycle",
                  "24/7 Enterprise Support",
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-slate-700 hover:translate-x-1 transition-transform">
                    <CheckCircle2 className="text-[#06b6d4] w-5 h-5 flex-shrink-0" />
                    <span className="font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[500px]" data-anim="right">
              <div className="absolute top-0 left-0 w-[85%] h-[75%] rounded-[60px_4px_60px_4px] overflow-hidden shadow-2xl z-10 border border-gray-100">
                <img
                  src="/about.png"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  alt="Team collaboration"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[60%] h-[55%] rounded-[4px_60px_4px_60px] overflow-hidden shadow-2xl border-8 border-white z-20">
                <img
                  src="/about-2.png"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  alt="Development Office"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MISSION & VISION --- */}
      <section className="py-24 bg-gradient-to-br from-[#2F5D9B] via-[#1e3a6d] to-[#0f172a] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.1),transparent_60%)] pointer-events-none" />

        <div className="container mx-auto px-6 space-y-24 relative z-10">
          {/* Mission */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div data-anim="left">
              <div className="w-16 h-16 bg-blue-400/20 text-[#06b6d4] rounded-2xl flex items-center justify-center mb-6 shadow-glow">
                <Target size={32} />
              </div>
              <h3 className="text-4xl font-bold text-white mb-6">Our Mission</h3>
              <p className="text-blue-100/70 text-base leading-relaxed max-w-lg">
                To empower businesses by modernizing their core ecosystems
                through strategic technology consulting, seamless development,
                and intelligent automation that drives measurable growth.
              </p>
            </div>
            <div data-anim="right">
              <img
                src="/mission.jpg"
                alt="Mission"
                className="rounded-3xl shadow-2xl w-full h-[300px] object-cover border border-white/10 hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Vision */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1" data-anim="left">
              <img
                src="/vision.jpg"
                alt="Vision"
                className="rounded-3xl shadow-2xl w-full h-[300px] object-cover border border-white/10 hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="order-1 md:order-2" data-anim="right">
              <div className="w-16 h-16 bg-blue-400/20 text-[#2F5D9B] rounded-2xl flex items-center justify-center mb-6 shadow-glow">
                <Rocket size={32} />
              </div>
              <h3 className="text-4xl font-bold text-white mb-6">Our Vision</h3>
              <p className="text-blue-100/70 text-base leading-relaxed max-w-lg">
                To be the world's most trusted partner in technological
                evolution, bridging the gap between human creativity and
                software potential to build a smarter digital future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CORE VALUES --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-16 space-y-4" data-anim="up">
            <span className="text-[#2F5D9B] font-bold uppercase tracking-widest text-xs">
              Foundational Pillars
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#2F5D9B]">
              Our Core Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Incessant Innovation", desc: "Setting trends in AI, Cloud, and SaaS to keep your business at the forefront.", icon: Lightbulb, color: "cyan" },
              { title: "Uncompromising Quality", desc: "Enterprise-standard precision in every line of code and every pixel.", icon: ShieldCheck, color: "blue" },
              { title: "Technical Integrity", desc: "Transparency and trust-driven partnerships that deliver on every promise.", icon: Users, color: "orange" },
            ].map((v, i) => (
              <FeatureCard key={v.title} {...v} anim="up" delay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      {/* --- STATS --- */}
      <section ref={statsRef} className="py-20 bg-[#2F5D9B] text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { val: "10+", label: "Years Experience" },
              { val: "500+", label: "Projects Delivered" },
              { val: "50+", label: "Global Clients" },
              { val: "99%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <StatItem key={stat.label} {...stat} triggered={statsTriggered} />
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div data-anim="zoom" className="bg-[#0f172a] rounded-[30px] p-10 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#06b6d4]/10 blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                Partner with the Leaders in <br />
                <span className="text-[#06b6d4]">Digital Transformation</span>
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Let's discuss how we can scale your business with custom software designed for the next generation.
              </p>
            </div>
            <a
              href="/#contact"
              className="group flex items-center space-x-4 px-8 py-4 bg-[#06b6d4] text-[#020617] font-bold text-lg rounded-xl hover:bg-white hover:-translate-y-1 transition-all shadow-xl active:scale-95"
            >
              <span>Build Tomorrow</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
