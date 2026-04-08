"use client";

import { useEffect, useRef, useState } from "react";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Layout, 
  Settings2, 
  Link2, 
  LifeBuoy, 
  Search, 
  BarChart3, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Brain,
  MessageSquare,
  Globe,
  CheckCircle2,
  ChevronDown,
  Quote,
  ArrowRight,
  Phone,
  Rocket,
  TestTube2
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
   StatBox Component
───────────────────────────────────────────── */
function StatBox({ val, label, triggered }) {
  const target = parseInt(val);
  const suffix = val.replace(/[0-9]/g, "");
  const display = useCounterAnimation(target, suffix, triggered);

  return (
    <div className="text-center p-8 bg-blue-50/50 rounded-2xl border border-blue-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="text-4xl font-extrabold text-[#2F5D9B] mb-2">{display}</div>
      <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">{label}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ServiceCard Component
───────────────────────────────────────────── */
function ServiceCard({ icon: Icon, title, desc, anim, delay, href }) {
  return (
    <a 
      href={href || "#"}
      data-anim={anim} 
      style={{ transitionDelay: `${delay}ms` }}
      className="group anim-card block relative overflow-hidden rounded-3xl border border-gray-100 bg-[#f8fafc] p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-[#06b6d4]"
    >
      <div className="absolute -right-8 -top-8 text-blue-500/5 transition-all duration-700 group-hover:right-4 group-hover:top-4 group-hover:opacity-10">
        <Icon size={160} />
      </div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 text-[#2F5D9B] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#06b6d4] group-hover:text-white">
          <Icon size={32} />
        </div>
        <h3 className="mb-4 text-xl font-bold text-[#2F5D9B] transition-colors">{title}</h3>
        <p className="text-sm leading-relaxed text-gray-500 mb-6">{desc}</p>
        <div className="mt-auto flex items-center gap-2 text-sm font-bold text-[#06b6d4] group-hover:text-[#2F5D9B] transition-colors">
          <span>Explore Service</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </a>
  );
}

/* ─────────────────────────────────────────────
   FAQ Accordion Component
───────────────────────────────────────────── */
function FAQItem({ q, a, anim }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div data-anim={anim} className="anim-card border-l-4 border-[#06b6d4] bg-[#f8fafc] rounded-r-2xl mb-4 transition-all duration-300 hover:shadow-lg">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className="text-lg font-bold text-slate-800">{q}</span>
        <ChevronDown size={20} className={`text-[#06b6d4] transition-transform duration-300 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[300px] opacity-100 p-6 pt-0 border-t border-gray-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-sm leading-relaxed text-gray-500">{a}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN CRM PAGE
───────────────────────────────────────────── */
export default function CRMPage() {
  useScrollReveal();

  /* Stats tracking */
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

  const services = [
    { icon: BarChart3, title: "CRM Development", desc: "Build custom CRM systems tailored to your business needs with scalable architecture and modern tools.", anim: "left", delay: 0, href: "/crm#development" },
    { icon: Settings2, title: "CRM Customization", desc: "Customize existing platforms to match your workflows, branding, and specific requirements.", anim: "up", delay: 100, href: "/crm#customization" },
    { icon: Link2, title: "CRM Integration", desc: "Seamlessly connect your CRM with email, marketing tools, and third-party applications.", anim: "right", delay: 200, href: "/crm#integration" },
    { icon: LifeBuoy, title: "Support & Maintenance", desc: "Ongoing updates, bug fixes, and performance optimization for your critical business systems.", anim: "up", delay: 300, href: "/crm#support" },
  ];

  const benefits = [
    { icon: "🤝", title: "Better Customer Experience", desc: "Deliver personalized experiences and build stronger relationships with comprehensive customer profiles.", anim: "left" },
    { icon: "📊", title: "Real-Time Insights", desc: "Access dashboards and analytics to make data-driven decisions and track performance metrics.", anim: "up" },
    { icon: "⚡", title: "Faster Sales Process", desc: "Accelerate your sales cycle with automated follow-ups, task management, and pipeline tracking.", anim: "right" },
    { icon: "🔐", title: "Secure Data", desc: "Enterprise-grade security with encryption, role-based access, and compliance with data protection regulations.", anim: "left" },
    { icon: "📈", title: "Scalable CRM", desc: "Grow your CRM with your business—add users, features, and integrations as your needs evolve.", anim: "zoom" },
    { icon: "🧠", title: "Smart Automation", desc: "Leverage AI-powered features for lead scoring, predictive analytics, and intelligent recommendations.", anim: "right" },
  ];

  const industries = [
    { img: "real-estate.png", title: "Real Estate", desc: "Property management, lead tracking, and client relationships." },
    { img: "Healthcare-BGV-scaled-1.jpg", title: "Healthcare", desc: "Patient management, appointments, and medical records." },
    { img: "ecommerce-solutions-service.jpeg", title: "E-commerce", desc: "Customer orders, inventory, and marketing campaigns." },
    { img: "finance.png", title: "Finance", desc: "Client portfolios, compliance, and financial planning." },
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
        [data-anim="zoom"]  { transform: scale(0.65); }
        [data-anim].revealed { opacity: 1 !important; transform: none !important; }

        /* On mobile, convert left/right slide to vertical to avoid overflow */
        @media (max-width: 768px) {
          [data-anim="left"],
          [data-anim="right"] {
            transform: translateY(40px);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .float-anim { animation: float 6s ease-in-out infinite; }
      `}</style>

      {/* ── HERO ── */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="http://technovexasolutions.com/wp-content/uploads/2026/01/8-Step-Guide-to-CRM-System-Design-Development-800x500-1.png"
            alt="CRM Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div data-anim="up">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
              CRM <span className="text-[#06b6d4]">Applications</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#2F5D9B] mx-auto mt-6 rounded-full" />
          </div>
        </div>
      </section>

      {/* --- STRATEGIC OVERVIEW / CTA --- */}
      <section className="py-16 bg-white border-b border-gray-100 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8" data-anim="up">
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed italic">
              "We design, customize, and integrate comprehensive CRM applications that transform customer relationships, boost sales productivity, and automate business workflows."
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#services"
                className="group flex items-center space-x-3 px-8 py-4 bg-[#2F5D9B] text-white font-bold rounded-xl hover:bg-[#1e3a6d] hover:-translate-y-1 transition-all shadow-xl active:scale-95"
              >
                <span>Explore CRM Solutions</span>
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
            Our CRM Application Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            CRM Implementation Process
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { icon: Search, label: "Analyze", anim: "left" },
              { icon: Layout, label: "Design", anim: "up" },
              { icon: Settings2, label: "Build", anim: "zoom" },
              { icon: TestTube2, label: "Test", anim: "up" },
              { icon: Rocket, label: "Launch", anim: "right" },
            ].map((p, i) => (
              <div 
                key={i} 
                data-anim={p.anim}
                className="group anim-card flex flex-col items-center justify-center rounded-3xl bg-white p-6 md:p-10 text-center transition-all duration-300 hover:bg-[#06b6d4] hover:text-white hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-4 text-[#2F5D9B] group-hover:text-white transition-colors">
                  <p.icon size={32} />
                </div>
                <div className="font-bold text-base md:text-lg">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Why Choose Our CRM Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} data-anim={b.anim} className="anim-card group p-8 bg-[#f8fafc] rounded-3xl border-l-4 border-[#06b6d4] transition-all duration-300 hover:bg-white hover:shadow-2xl">
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{b.icon}</div>
                <h3 className="text-xl font-bold text-[#2F5D9B] mb-4">{b.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            CRM Solutions by Industry
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <div key={i} data-anim="zoom" className="anim-card group relative p-6 bg-white rounded-3xl border border-gray-100 shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <img src={ind.img} className="w-full h-36 md:h-44 object-cover rounded-2xl mb-4 group-hover:scale-105 transition-transform duration-500" alt={ind.title} />
                <h3 className="text-base md:text-lg font-bold text-[#2F5D9B] mb-2">{ind.title}</h3>
                <p className="text-xs text-gray-400">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ── */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-anim="left">
            <img src="Mastering-Salesforce-Integration-in-the-2024-Digital-Ecosystem.jpg" className="rounded-3xl shadow-2xl w-full" alt="Integrations" />
          </div>
          <div data-anim="right">
            <h2 className="text-3xl font-bold text-[#2F5D9B] mb-6 tracking-tight">Seamless Integration Ecosystem</h2>
            <p className="text-gray-500 mb-8 max-w-md leading-relaxed">
              Integrate your CRM with popular tools to create a unified ecosystem. Connect with email, marketing, accounting, and more.
            </p>
            <ul className="space-y-4">
              {[
                { icon: "📧", label: "Email Integration", tools: "Gmail, Outlook, Office 365" },
                { icon: "💳", label: "Payment Gateways", tools: "Stripe, PayPal, Square" },
                { icon: "📊", label: "Analytics Tools", tools: "Google Analytics, Mixpanel" },
                { icon: "💬", label: "Communication", tools: "Slack, WhatsApp, Twilio" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:translate-x-2">
                  <div className="text-2xl mt-1 flex-shrink-0">{item.icon}</div>
                  <div>
                    <div className="font-bold text-[#2F5D9B] text-sm">{item.label}</div>
                    <div className="text-xs text-gray-400">{item.tools}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Customer Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { author: "Sarah Johnson", role: "Sales Director, TechCorp", text: "Our sales productivity increased by 45% after implementing the custom CRM solution. The automation features saved our team countless hours every week.", avatar: "SJ" },
              { author: "Michael Chen", role: "CEO, GrowthHub", text: "The CRM customization perfectly matched our workflow. Customer retention improved by 30% within the first quarter. Highly recommended!", avatar: "MC" },
              { author: "Emily Rodriguez", role: "Operations Manager, RetailPro", text: "Seamless integration with our existing tools made the transition smooth. The support team was exceptional throughout the implementation process.", avatar: "ER" },
            ].map((t, i) => (
              <div key={i} data-anim="up" className="anim-card group p-8 bg-[#f8fafc] rounded-3xl border border-transparent transition-all duration-300 hover:bg-white hover:shadow-2xl hover:border-[#06b6d4]">
                <Quote size={40} className="text-[#06b6d4]/20 mb-6 group-hover:text-[#06b6d4] transition-colors" />
                <p className="text-sm italic leading-relaxed text-gray-500 mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#2F5D9B] to-[#06b6d4] flex items-center justify-center text-white font-bold flex-shrink-0">{t.avatar}</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{t.author}</h4>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS SECTION ── */}
      <section ref={statsRef} className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-anim="left">
            <h2 className="text-3xl font-extrabold text-[#2F5D9B] mb-8">Our CRM Impact by Numbers</h2>
            <div className="grid grid-cols-2 gap-6">
              <StatBox val="250+" label="Projects Delivered" triggered={statsTriggered} />
              <StatBox val="98%" label="Satisfaction Rate" triggered={statsTriggered} />
              <StatBox val="45%" label="Avg. Sales Increase" triggered={statsTriggered} />
              <div className="hidden md:block" />
            </div>
          </div>
          <div data-anim="right">
            <img src="CRM-Data-Capture-Blog-Feature.jpg" className="rounded-3xl shadow-2xl w-full" alt="Impact" />
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 data-anim="up" className="text-center mb-12 text-3xl md:text-4xl font-extrabold text-[#2F5D9B]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <FAQItem q="How long does CRM implementation take?" a="Implementation time varies based on complexity. A basic setup takes 2-4 weeks, while enterprise solutions take 8-12 weeks." anim="up" />
            <FAQItem q="Can you migrate data from our existing CRM?" a="Yes! We provide complete data migration services with zero data loss." anim="up" />
            <FAQItem q="Do you provide training for our team?" a="Absolutely! We offer comprehensive training sessions, documentation, and workshops." anim="up" />
            <FAQItem q="What kind of support do you offer?" a="We provide ongoing support including updates, bug fixes, and technical assistance." anim="up" />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-[#2F5D9B] py-24 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#06b6d4_1.5px,transparent_1.5px)] [background-size:40px_40px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 data-anim="up" className="text-3xl md:text-4xl font-extrabold mb-8 leading-tight">
            Ready to Transform Your Customer Relationships?
          </h2>
          <p data-anim="up" className="text-blue-100/70 mb-12 text-lg italic">
            Schedule a free consultation and let's build the perfect CRM solution for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="tel:+917095076699" 
              className="inline-flex items-center gap-3 rounded-2xl bg-[#06b6d4] px-8 py-5 text-base md:text-lg font-bold text-[#020617] shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white active:scale-95"
            >
              <Phone size={24} /> 📞 Call Now: +91 7095076699
            </a>
          </div>
          <p data-anim="up" className="mt-12 text-sm text-blue-200/50 uppercase tracking-widest font-bold">
            Free CRM audit • Personalized demo • No obligation
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}