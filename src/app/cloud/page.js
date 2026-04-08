"use client";

import { useEffect, useRef, useState } from "react";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Cloud, 
  Layers, 
  Settings, 
  Database, 
  ShieldCheck, 
  Globe, 
  Zap, 
  DollarSign, 
  Rocket,
  Search,
  PenTool,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  Cpu,
  Server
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
   CloudServiceCard
───────────────────────────────────────────── */
function CloudServiceCard({ href, icon: Icon, title, desc, bgImg, anim }) {
  return (
    <a href={href} className="group block relative overflow-hidden rounded-2xl border border-gray-100 bg-[#f8fafc] transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl h-[300px]" data-anim={anim}>
      <div className="absolute inset-0 z-0 translate-x-full translate-y-full transition-transform duration-900 ease-out group-hover:translate-x-0 group-hover:translate-y-0">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${bgImg})` }}
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <div className="relative z-10 p-8 h-full flex flex-col items-center justify-center text-center transition-all duration-400 group-hover:-translate-y-2">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 text-2xl text-[#2F5D9B] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#06b6d4] group-hover:text-white">
          <Icon size={28} />
        </div>
        <h3 className="mb-3 text-xl font-bold text-[#2F5D9B] transition-colors duration-300 group-hover:text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-gray-500 transition-colors duration-300 group-hover:text-gray-200 mb-6">{desc}</p>
        <div className="mt-auto flex items-center gap-2 text-sm font-bold text-[#2F5D9B] group-hover:text-white transition-colors">
          <span>Learn More</span>
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </a>
  );
}

/* ─────────────────────────────────────────────
   BenefitCard
───────────────────────────────────────────── */
function BenefitCard({ title, desc, anim }) {
  return (
    <div data-anim={anim} className="group anim-card relative overflow-hidden border-l-4 border-[#06b6d4] bg-[#f8fafc] p-8 transition-all duration-300 hover:bg-white hover:shadow-xl hover:translate-x-2">
      <h4 className="text-lg font-bold text-[#2F5D9B] transition-colors duration-300">{title}</h4>
      <p className="mt-0 max-h-0 opacity-0 overflow-hidden text-sm leading-relaxed text-gray-500 transition-all duration-700 ease-in-out group-hover:mt-4 group-hover:max-h-[200px] group-hover:opacity-100">
        {desc}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TechItem
───────────────────────────────────────────── */
function TechItem({ img, name, desc, anim }) {
  return (
    <div data-anim={anim} className="group anim-card relative overflow-hidden rounded-2xl bg-white p-8 text-center border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-[#06b6d4]">
      <img src={img} alt={name} className="mx-auto h-16 w-16 object-contain mb-5" />
      <div className="text-lg font-bold text-[#2F5D9B] group-hover:text-[#06b6d4] transition-colors">{name}</div>
      <p className="mt-0 max-h-0 opacity-0 overflow-hidden text-xs leading-relaxed text-gray-500 transition-all duration-700 ease-in-out group-hover:mt-4 group-hover:max-h-[150px] group-hover:opacity-100">
        {desc}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   UseCaseCard
───────────────────────────────────────────── */
function UseCaseCard({ icon: Icon, title, desc, anim }) {
  return (
    <div data-anim={anim} className="group anim-card relative overflow-hidden rounded-2xl bg-[#f8fafc] p-10 border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:border-[#06b6d4]">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center text-[#06b6d4] group-hover:scale-110 transition-transform">
        <Icon size={36} />
      </div>
      <h3 className="text-xl font-bold text-center text-[#2F5D9B]">{title}</h3>
      <p className="mt-0 max-h-0 opacity-0 overflow-hidden text-sm leading-relaxed text-center text-gray-500 transition-all duration-700 ease-in-out group-hover:mt-4 group-hover:max-h-[200px] group-hover:opacity-100">
        {desc}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────── */
export default function CloudPage() {
  useScrollReveal();

  const services = [
    {  
      icon: Cloud, 
      title: "Cloud Migration", 
      desc: "Move applications & data to the cloud securely.", 
      bgImg: "/cloud-migration.jpg",
      anim: "left",
      href: "/cloud#migration"
    },
    { 
      icon: Layers, 
      title: "Cloud Architecture", 
      desc: "Design scalable, high-availability cloud systems.", 
      bgImg: "/cloud-architecture.webp",
      anim: "up",
      href: "/cloud#architecture"
    },
    {  
      icon: Settings, 
      title: "DevOps & CI/CD", 
      desc: "Automated deployments & faster releases.", 
      bgImg: "Devops.webp",
      anim: "right",
      href: "/cloud#devops"
    },
  ];

  const benefits = [
    { title: "💰 Cost Efficiency", desc: "Reduce infrastructure costs by up to 40% with pay-as-you-go pricing. Eliminate capital expenses and only pay for what you use.", anim: "left" },
    { title: "⚡ Rapid Scalability", desc: "Scale resources instantly based on demand. Handle traffic spikes effortlessly without manual intervention or downtime.", anim: "up" },
    { title: "🔒 Enhanced Security", desc: "Enterprise-grade security with encryption, compliance certifications, and 24/7 monitoring to protect your data.", anim: "right" },
    { title: "🌐 Global Reach", desc: "Deploy applications across multiple regions worldwide for lower latency and better user experience.", anim: "left" },
    { title: "🔄 High Availability", desc: "99.99% uptime SLA with automatic failover, redundancy, and disaster recovery built into the infrastructure.", anim: "up" },
    { title: "🚀 Faster Innovation", desc: "Launch new features in hours instead of weeks. Focus on building products, not managing infrastructure.", anim: "right" },
  ];

  const technologies = [
    { img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", name: "AWS", desc: "Industry-leading cloud platform offering over 200 services including EC2, S3, and Lambda.", anim: "left" },
    { img: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg", name: "Azure", desc: "Enterprise cloud with strong integration for Windows environments and AI services.", anim: "up" },
    { img: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg", name: "GCP", desc: "Advanced infrastructure with powerful data analytics and ML tools.", anim: "right" },
    { img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg", name: "Docker", desc: "Containerization platform for consistent deployment across environments.", anim: "left" },
    { img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg", name: "Kubernetes", desc: "Orchestration system for automating deployment and scaling.", anim: "up" },
    { img: "https://upload.wikimedia.org/wikipedia/commons/0/04/Terraform_Logo.svg", name: "Terraform", desc: "Infrastructure as Code tool for efficient resource management.", anim: "right" },
  ];

  const useCases = [
    { icon: TrendingUp, title: "Scalable Applications", desc: "Build applications that automatically scale up or down based on demand. Handle traffic spikes with ease.", anim: "left" },
    { icon: Database, title: "Backup & Recovery", desc: "Protect critical data with automated backups, geo-redundant storage, and instant recovery options.", anim: "up" },
    { icon: Globe, title: "Global Deployment", desc: "Deploy apps across multiple continents with low-latency edge locations and CDN integration.", anim: "up" },
    { icon: Zap, title: "High Performance", desc: "Leverage cutting-edge infrastructure for demanding workloads and real-time processing.", anim: "right" },
  ];

  return (
    <main className={montserrat.className} style={{ overflowX: "hidden", maxWidth: "100vw" }}>
      <Navbar scrolled={true} navLinks={navLinks} />
      
      <style>{`
        html, body {
          overflow-x: hidden;
          max-width: 100%;
        }

        [data-anim] {
          opacity: 0;
          transition: opacity 1s ease, transform 1s ease;
        }
        [data-anim="left"]  { transform: translateX(-60px); }
        [data-anim="right"] { transform: translateX(60px); }
        [data-anim="up"]    { transform: translateY(60px); }
        [data-anim="zoom"]  { transform: scale(0.6); }
        [data-anim].revealed { opacity: 1 !important; transform: none !important; }

        @media (max-width: 768px) {
          [data-anim="left"],
          [data-anim="right"] {
            transform: translateY(40px);
          }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/cloud.jpg"
            alt="Cloud Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div data-anim="up">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
              Cloud <span className="text-[#06b6d4]">Services</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#2F5D9B] mx-auto mt-6 rounded-full" />
          </div>
        </div>
      </section>

      {/* --- STRATEGIC OVERVIEW / CTA --- */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8" data-anim="up">
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed italic">
              "Accelerate innovation, reduce costs, and scale effortlessly with our end-to-end cloud services designed for modern enterprises."
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#services"
                className="group flex items-center space-x-3 px-8 py-4 bg-[#2F5D9B] text-white font-bold rounded-xl hover:bg-[#1e3a6d] hover:-translate-y-1 transition-all shadow-xl active:scale-95"
              >
                <span>Explore Cloud Solutions</span>
                <Rocket className="group-hover:translate-x-2 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Our Cloud Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <CloudServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Why Choose Cloud Solutions?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <BenefitCard key={b.title} {...b} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Cloud Technologies We Work With
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((t) => (
              <TechItem key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Cloud Use Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((uc) => (
              <UseCaseCard key={uc.title} {...uc} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Our Cloud Process
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "🔍 Assess", anim: "left" },
              { label: "🏗️ Design", anim: "up" },
              { label: "☁️ Migrate", anim: "up" },
              { label: "🧪 Optimize", anim: "up" },
              { label: "🚀 Scale", anim: "right" },
            ].map((step, i) => (
              <div 
                key={i} 
                data-anim={step.anim}
                className="group anim-card flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 md:p-10 text-center font-bold text-[#2F5D9B] transition-all duration-300 hover:bg-[#06b6d4] hover:text-white hover:-translate-y-2 hover:shadow-xl text-sm md:text-base"
              >
                {step.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-br from-[#020617] to-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div data-anim="up" className="anim-card text-white">
            <h3 className="mb-10 text-3xl font-extrabold">Ready to move to the cloud?</h3>
            <a 
              href="/#contact" 
              className="inline-block rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9] px-12 py-5 text-lg font-bold text-[#020617] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[#06b6d4]/50"
            >
              Contact Us →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}