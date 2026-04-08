"use client";

import { useEffect, useRef, useState } from "react";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Brain, 
  BarChart3, 
  Bot, 
  MessageSquare, 
  CheckCircle2, 
  Zap, 
  DollarSign, 
  TrendingUp, 
  Rocket,
  Search,
  Settings2,
  TestTube2,
  Globe,
  Quote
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
   StatCard
───────────────────────────────────────────── */
function StatCard({ target, suffix, label, triggered }) {
  const display = useCounterAnimation(target, suffix, triggered);
  return (
    <div className="text-center">
      <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#06b6d4] to-[#2F5D9B] bg-clip-text text-transparent block">
        {display}
      </span>
      <span className="text-sm text-gray-500 mt-2 font-semibold uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   AIServiceCard
───────────────────────────────────────────── */
function AIServiceCard({ href, icon: Icon, title, desc, features, bgImg, anim }) {
  return (
    <a href={href} className="group block relative overflow-hidden rounded-2xl border border-gray-100 bg-[#f8fafc] transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl h-full" data-anim={anim}>
      {/* Background reveal effect */}
      <div className="absolute inset-0 z-0 translate-y-full transition-transform duration-700 ease-out group-hover:translate-y-0">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${bgImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2F5D9B]/75 to-[#1e293b]/70" />
      </div>

      <div className="relative z-10 p-6 h-full flex flex-col items-center justify-center text-center transition-all duration-500 group-hover:-translate-y-2">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 text-xl text-[#2F5D9B] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-gradient-to-r group-hover:from-[#06b6d4] group-hover:to-[#2F5D9B] group-hover:text-white">
          <Icon size={24} />
        </div>
        <h3 className="mb-2 text-lg font-bold text-[#2F5D9B] transition-colors duration-300 group-hover:text-white">{title}</h3>
        <p className="mb-4 text-xs leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-200">{desc}</p>
        
        <ul className="space-y-1.5 text-left text-[11px] text-gray-500 transition-colors duration-300 group-hover:text-gray-300 w-full max-w-[180px]">
          {features.map((feat, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <CheckCircle2 size={10} className="text-[#06b6d4] mt-0.5 shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

/* ─────────────────────────────────────────────
   TechCard
───────────────────────────────────────────── */
function TechCard({ icon, name, anim }) {
  return (
    <div data-anim={anim} className="anim-card flex flex-col items-center justify-center rounded-xl border-2 border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#06b6d4] hover:shadow-xl group">
      <div className="mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <div className="text-sm font-bold text-gray-900 uppercase tracking-tight">{name}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   IndustryCard
───────────────────────────────────────────── */
function IndustryCard({ icon, title, desc, anim }) {
  return (
    <div data-anim={anim} className="anim-card group rounded-2xl border-2 border-transparent bg-gradient-to-br from-gray-50 to-blue-50 p-10 transition-all duration-500 hover:-translate-y-3 hover:border-[#06b6d4] hover:bg-gradient-to-br hover:from-[#2F5D9B] hover:to-[#06b6d4] hover:shadow-2xl">
      <div className="mb-6 text-5xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-500 group-hover:text-gray-200">{desc}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   BenefitCard
───────────────────────────────────────────── */
function BenefitCard({ icon: Icon, title, desc, anim }) {
  return (
    <div data-anim={anim} className="anim-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-9 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-[#06b6d4] hover:translate-x-3">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#2F5D9B] text-white">
        <Icon size={28} />
      </div>
      <h3 className="mb-4 text-xl font-bold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-blue-100/70">{desc}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   UseCaseBox
───────────────────────────────────────────── */
function UseCaseBox({ icon, title, desc, anim }) {
  return (
    <div data-anim={anim} className="anim-card flex min-h-[140px] flex-col items-center justify-center rounded-2xl border-2 border-transparent bg-white p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#06b6d4] hover:shadow-xl">
      <div className="mb-4 text-4xl">{icon}</div>
      <div className="mb-2 font-bold text-gray-900 group-hover:text-[#2F5D9B]">{title}</div>
      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ProcessStep
───────────────────────────────────────────── */
function ProcessStep({ num, title, desc, anim }) {
  return (
    <div data-anim={anim} className="anim-card group relative flex flex-col items-center rounded-2xl bg-blue-50 p-8 text-center transition-all duration-300 hover:bg-[#06b6d4] hover:-translate-y-2">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#06b6d4] bg-white font-bold text-[#2F5D9B] transition-colors duration-300 group-hover:border-white">
        {num}
      </div>
      <div className="mb-2 font-bold text-gray-900 group-hover:text-white">{title}</div>
      <p className="text-xs font-normal text-gray-500 group-hover:text-gray-100">{desc}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────── */
export default function AIPage() {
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

  const stats = [
    { target: 95, suffix: "%", label: "Client Satisfaction" },
    { target: 150, suffix: "+", label: "Projects Delivered" },
    { target: 40, suffix: "+", label: "AI Experts" },
    { target: 10, suffix: "+", label: "Years Experience" },
  ];

  const services = [
    { 
      icon: Brain, 
      title: "AI Consulting", 
      desc: "Strategic AI guidance for your business transformation", 
      bgImg: "AI-Consulting.jpg",
      features: ["AI Strategy Development", "Feasibility Analysis", "ROI Forecasting", "Implementation Roadmap"],
      anim: "up"
    },
    { 
      icon: BarChart3, 
      title: "Data Analytics", 
      desc: "Data-driven insights to power decision making", 
      bgImg: "Data-Analytics.jpg",
      features: ["Predictive Analytics", "Business Intelligence", "Data Visualization", "Real-time Dashboards"],
      anim: "up"
    },
    { 
      icon: Bot, 
      title: "ML Models", 
      desc: "Custom machine learning solutions tailored to you", 
      bgImg: "ML-Models.webp",
      features: ["Custom Algorithm Development", "Model Training & Optimization", "Deep Learning Solutions", "Continuous Improvement"],
      anim: "up"
    },
    { 
      icon: MessageSquare, 
      title: "Chatbots & Automation", 
      desc: "Smart automation for customer engagement", 
      bgImg: "Chatbots.png",
      features: ["Conversational AI", "24/7 Customer Support", "Process Automation", "Multi-platform Integration"],
      anim: "up"
    },
  ];

  const technologies = [
    { icon: "🐍", name: "Python" }, { icon: "🔥", name: "TensorFlow" }, { icon: "⚡", name: "PyTorch" },
    { icon: "📦", name: "Keras" }, { icon: "🌊", name: "Scikit-learn" }, { icon: "🤗", name: "Hugging Face" },
    { icon: "☁️", name: "AWS" }, { icon: "🔷", name: "Azure" }, { icon: "🌐", name: "Google Cloud" },
    { icon: "🔮", name: "OpenAI" }, { icon: "🔗", name: "LangChain" }, { icon: "⚙️", name: "Spark" },
  ];

  const industries = [
    { icon: "🏥", title: "Healthcare", desc: "Diagnostic tools, patient monitoring, and drug discovery acceleration." },
    { icon: "💰", title: "Finance", desc: "Fraud detection, algorithmic trading, and risk assessment models." },
    { icon: "🛍️", title: "Retail", desc: "Personalized recommendations, demand forecasting, and pricing." },
    { icon: "🏭", title: "Manufacturing", desc: "Predictive maintenance, quality control, and supply chain." },
    { icon: "🎓", title: "Education", desc: "Adaptive learning, student analytics, and automated grading." },
    { icon: "🚚", title: "Logistics", desc: "Route optimization, autonomous systems, and fleet management." },
  ];

  const benefits = [
    { icon: Zap, title: "Efficiency", desc: "Automate repetitive tasks and reduce processing time by up to 40%." },
    { icon: DollarSign, title: "Cost Reduction", desc: "Reduce operational costs by up to 30% through predictive maintenance." },
    { icon: TrendingUp, title: "Decision Making", desc: "Data-driven insights revealed from patterns invisible to humans." },
    { icon: Rocket, title: "Advantage", desc: "Stay ahead with AI technology that enhances customer innovation." },
  ];

  const useCases = [
    { icon: "📈", title: "Predictive", desc: "Forecast trends and behaviors" },
    { icon: "🛒", title: "Recommendations", desc: "Personalized content systems" },
    { icon: "📞", title: "Automation", desc: "Intelligent chatbot support" },
    { icon: "🧠", title: "Fraud Detection", desc: "Real-time anomaly monitoring" },
    { icon: "👁️", title: "Vision", desc: "Image recognition inspection" },
    { icon: "🗣️", title: "NLP", desc: "Language analysis processing" },
    { icon: "🔧", title: "Maintenance", desc: "Equipment failure prediction" },
    { icon: "📊", title: "Intelligence", desc: "Automated reporting systems" },
  ];

  const process = [
    { title: "Discover", desc: "Understand business goals" },
    { title: "Data Prep", desc: "Clean & prepare data" },
    { title: "Model", desc: "Develop & train AI" },
    { title: "Test", desc: "Validate performance" },
    { title: "Deploy", desc: "Implement & monitor" },
  ];

  return (
    <main className={montserrat.className}>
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

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .float-anim { animation: float 5s ease-in-out infinite; }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.5); }
          50% { box-shadow: 0 0 40px rgba(6, 182, 212, 0.8); }
        }
        .glow-anim { animation: glow 2s ease-in-out infinite; }
      `}</style>
      
      {/* ── HERO ── */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/custom.png"
            alt="AI Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div data-anim="up">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
              AI & ML <span className="text-[#06b6d4]">Services</span>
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
              "Unlock the potential of Artificial Intelligence to transform your business operations through specialized consulting, machine learning modeling, and intelligent data automation."
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+917095076699"
                className="group flex items-center space-x-3 px-8 py-4 bg-[#2F5D9B] text-white font-bold rounded-xl hover:bg-[#1e3a6d] hover:-translate-y-1 transition-all shadow-xl active:scale-95"
              >
                <span>Get AI Solutions</span>
                <Rocket className="group-hover:translate-x-2 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES & STATS ── */}
      <section className="py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 data-anim="up" className="mb-4 text-2xl md:text-3xl font-extrabold text-[#2F5D9B]">Our AI & ML Services</h2>
            <p data-anim="up" className="mx-auto max-w-2xl text-gray-400 text-sm italic">
              We deliver cutting-edge artificial intelligence and machine learning solutions that drive innovation and growth.
            </p>
            
            <div ref={statsRef} className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-12 border-y border-gray-100 py-12">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} triggered={statsTriggered} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <AIServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 data-anim="up" className="text-center mb-12 text-2xl md:text-3xl font-extrabold text-[#2F5D9B]">
            Technologies We Master
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {technologies.map((t, i) => (
              <TechCard key={t.name} {...t} anim="zoom" />
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 data-anim="up" className="text-center mb-12 text-2xl md:text-3xl font-extrabold text-[#2F5D9B]">
            Industries We Serve
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <IndustryCard key={ind.title} {...ind} anim="up" />
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2F5D9B] via-[#1e293b] to-[#0f172a] py-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 data-anim="up" className="text-center mb-12 text-2xl md:text-3xl font-extrabold text-white">Why Choose Our AI Solutions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((b, i) => (
              <BenefitCard key={b.title} {...b} anim={i % 2 === 0 ? "left" : "right"} />
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 data-anim="up" className="text-center mb-16 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">AI Use Cases</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-7">
            {useCases.map((uc, i) => (
              <UseCaseBox key={uc.title} {...uc} anim="up" />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 data-anim="up" className="text-center mb-16 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">Our AI Process</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {process.map((step, i) => (
              <ProcessStep key={step.title} num={i + 1} {...step} anim="zoom" />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 data-anim="up" className="mb-16 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { author: "Sarah Chen", role: "CTO, MediHealth", text: "Technovexa transformed our patient care system with their AI diagnostic tool. We've seen a 35% improvement in early detection.", avatar: "SC" },
              { author: "Michael Rodriguez", role: "VP, RetailPro", text: "The recommendation engine they built increased our conversion rate by 42% in just three months. They understood our business perfectly.", avatar: "MR" },
              { author: "Priya Sharma", role: "Director, FinSecure", text: "Their fraud detection system saved us millions. Caught patterns our traditional systems missed, with incredibly low false positives.", avatar: "PS" },
            ].map((t, i) => (
              <div key={i} data-anim="up" className="anim-card group rounded-2xl bg-white p-10 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#06b6d4] border-2 border-transparent">
                <Quote size={40} className="mb-6 text-[#06b6d4]/20 group-hover:text-[#06b6d4] transition-colors" />
                <p className="mb-8 text-sm italic leading-relaxed text-gray-600">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#2F5D9B] to-[#06b6d4] font-bold text-white uppercase">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{t.author}</h4>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-[#0ea5e9]">
        <div className="max-w-7xl mx-auto px-6">
          <div data-anim="up" className="anim-card glow-anim flex flex-col md:flex-row items-center justify-between gap-10 rounded-3xl bg-white p-14 shadow-2xl">
            <h3 className="text-3xl font-extrabold text-[#2F5D9B]">Ready to transform your business with AI?</h3>
            <a 
              href="tel:+917095076699" 
              className="inline-block rounded-xl bg-gradient-to-r from-[#2F5D9B] to-[#06b6d4] px-10 py-4 text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-lg whitespace-nowrap"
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
