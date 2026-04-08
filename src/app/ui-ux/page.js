"use client";

import { useEffect, useRef, useState } from "react";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Rocket } from "lucide-react";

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
    <div
      data-anim="up"
      className="anim-card bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 text-center border border-blue-100 shadow-sm"
    >
      <div className="text-5xl font-extrabold text-[#2F5D9B] mb-2">{display}</div>
      <div className="text-sm text-gray-600 font-semibold">{label}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ServiceCard
───────────────────────────────────────────── */
function ServiceCard({ href, img, title, desc, anim }) {
  return (
    <a href={href} className="block no-underline text-inherit group">
      <div
        data-anim={anim}
        className="anim-card bg-gray-50 rounded-2xl overflow-hidden text-center cursor-pointer transition-all duration-400 hover:-translate-y-3 hover:shadow-2xl"
      >
        <div className="h-44 overflow-hidden">
          <img
            src={img}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mt-5 mb-2">{title}</h3>
        <p className="text-sm text-gray-500 px-5 pb-6 leading-relaxed">{desc}</p>
      </div>
    </a>
  );
}

/* ─────────────────────────────────────────────
   FeatureItem
───────────────────────────────────────────── */
function FeatureItem({ icon, title, desc, anim }) {
  return (
    <div
      data-anim={anim}
      className="anim-card flex gap-5 p-6 bg-white rounded-xl shadow-sm hover:translate-x-2 hover:shadow-md transition-all duration-300"
    >
      <div className="text-4xl min-w-[56px]">{icon}</div>
      <div>
        <h4 className="text-base font-bold text-gray-900 mb-2">{title}</h4>
        <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ProcessStep
───────────────────────────────────────────── */
function ProcessStep({ label, isLast }) {
  return (
    <div className="relative">
      <div
        data-anim="up"
        className="anim-card bg-blue-50 text-[#2F5D9B] font-bold px-5 py-6 rounded-2xl text-center text-sm hover:bg-[#2F5D9B] hover:text-white hover:-translate-y-2 hover:scale-105 transition-all duration-300 cursor-default"
      >
        {label}
      </div>
      {!isLast && (
        <span className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-[#2F5D9B] text-2xl font-bold z-10">
          →
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PortfolioItem
───────────────────────────────────────────── */
function PortfolioItem({ img, title, sub }) {
  return (
    <div
      data-anim="zoom"
      className="anim-card rounded-xl overflow-hidden relative cursor-pointer h-72 group"
    >
      <img
        src={img}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
        <h4 className="text-white text-lg font-bold mb-1">{title}</h4>
        <p className="text-gray-300 text-sm">{sub}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ToolCard
───────────────────────────────────────────── */
function ToolCard({ icon, name }) {
  return (
    <div
      data-anim="zoom"
      className="anim-card bg-gray-50 p-7 rounded-xl text-center transition-all duration-300 border-2 border-transparent hover:border-[#e06b2d] hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="text-5xl mb-3">{icon}</div>
      <div className="text-sm font-bold text-gray-900">{name}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   BlogCard
───────────────────────────────────────────── */
function BlogCard({ img, date, readTime, title, excerpt, anim }) {
  return (
    <div
      data-anim={anim}
      className="anim-card bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="flex gap-4 text-xs text-gray-400 mb-3">
          <span>📅 {date}</span>
          <span>⏱️ {readTime}</span>
        </div>
        <h4 className="text-base font-bold text-gray-900 mb-2">{title}</h4>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{excerpt}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TestimonialCard
───────────────────────────────────────────── */
function TestimonialCard({ text, initials, name, role, anim }) {
  return (
    <div
      data-anim={anim}
      className="anim-card bg-white p-9 rounded-2xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
    >
      <div className="text-4xl text-[#06b6d4] mb-4">"</div>
      <p className="text-sm text-gray-600 leading-relaxed italic mb-6">{text}</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2F5D9B] to-[#06b6d4] flex items-center justify-center text-white font-bold text-base">
          {initials}
        </div>
        <div>
          <h5 className="text-sm font-bold text-gray-900">{name}</h5>
          <p className="text-xs text-gray-400">{role}</p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FaqItem
───────────────────────────────────────────── */
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      data-anim="up"
      className="anim-card bg-white mb-4 rounded-xl overflow-hidden shadow-sm"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-7 py-6 text-left text-base font-semibold text-gray-900 hover:bg-gray-50 hover:text-[#2F5D9B] transition-colors duration-200"
      >
        {question}
        <span
          className={`text-xl transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-400 ${
          open ? "max-h-72 pb-6" : "max-h-0"
        } px-7 text-sm text-gray-600 leading-relaxed`}
      >
        {answer}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────── */
export default function UiuxPage() {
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
    { target: 500, suffix: "+", label: "Projects Completed" },
    { target: 98, suffix: "%", label: "Client Satisfaction" },
    { target: 50, suffix: "+", label: "Design Awards" },
    { target: 10, suffix: "+", label: "Years Experience" },
  ];

  const services = [
    { img: "Ui.gif", title: "UI Design", desc: "Visually stunning and brand-consistent design interfaces.", anim: "right" },
    { img: "Ux.gif", title: "UX Design", desc: "Optimized user journeys for usability and conversions.", anim: "zoom" },
    { img: "Prototyping.gif", title: "Prototyping", desc: "Interactive prototypes for testing verification and validation.", anim: "flip" },
    { img: "user-research.gif", title: "User Research", desc: "Understanding user behavior, needs, and pain points.", anim: "left" },
    { img: "wireframing.gif", title: "Wireframing", desc: "Low & high-fidelity wireframes for structure and flow.", anim: "up" },
  ];

  const features = [
    { icon: "🎯", title: "User-Centered Approach", desc: "Every design decision is backed by user research and data-driven insights to ensure optimal user experience.", anim: "left" },
    { icon: "⚡", title: "Fast Turnaround", desc: "We deliver high-quality designs on time without compromising creativity or attention to detail.", anim: "right" },
    { icon: "🔄", title: "Iterative Process", desc: "Continuous refinement through feedback loops ensures your design evolves to perfection.", anim: "left" },
    { icon: "💎", title: "Premium Quality", desc: "Award-winning designs that combine aesthetics with functionality for maximum impact.", anim: "right" },
  ];

  const process = ["🔍 Research", "🧩 Wireframe", "🎨 Design", "🧪 Test", "🚀 Deliver"];

  const portfolio = [
    { img: "E-Commerce.webp", title: "E-Commerce Mobile App", sub: "iOS & Android Design" },
    { img: "Analytics.gif", title: "Analytics Dashboard", sub: "Web Application" },
    { img: "SaaS.gif", title: "SaaS Platform", sub: "Responsive Web Design" },
  ];

  const tools = [
    { icon: "🎨", name: "Figma" }, { icon: "✏️", name: "Adobe XD" }, { icon: "🖼️", name: "Sketch" },
    { icon: "🎭", name: "Photoshop" }, { icon: "📐", name: "Illustrator" }, { icon: "🔄", name: "InVision" },
  ];

  

  const testimonials = [
    { text: "The UI/UX team transformed our app completely. User engagement increased by 150% within the first month. Their attention to detail is unmatched!", initials: "SM", name: "Sarah Mitchell", role: "CEO, TechStart Inc.", anim: "left" },
    { text: "Professional, creative, and deadline-oriented. They understood our vision and delivered a design that exceeded expectations. Highly recommend!", initials: "JD", name: "James Davidson", role: "Product Manager, InnovateCo", anim: "up" },
    { text: "Working with this team was seamless. They brought fresh ideas, backed by data and research. Our conversion rate doubled after the redesign!", initials: "EP", name: "Emily Parker", role: "Founder, DigitalWave", anim: "right" },
  ];

  const faqs = [
    { question: "How long does a typical UI/UX project take?", answer: "Project timelines vary based on scope and complexity. A typical website redesign takes 4-6 weeks, while a mobile app design can take 6-10 weeks. We provide detailed timelines during our initial consultation." },
    { question: "What's included in the user research phase?", answer: "Our user research includes competitor analysis, user interviews, surveys, persona development, user journey mapping, and usability testing to ensure data-driven design decisions." },
    { question: "Do you provide the design files after completion?", answer: "Yes! You'll receive all design files in your preferred format (Figma, Adobe XD, Sketch), including design system documentation, style guides, and assets ready for development." },
    { question: "Can you work with our existing development team?", answer: "Absolutely! We collaborate seamlessly with development teams, providing detailed specifications, developer handoff documentation, and ongoing support during implementation." },
    { question: "What if we need changes after the project is complete?", answer: "We offer post-launch support and maintenance packages. Minor adjustments are typically included for 30 days after delivery. For ongoing updates, we can discuss a retainer arrangement." },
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
        [data-anim="flip"]  { transform: rotateX(90deg); transform-origin: bottom; }
        [data-anim].revealed { opacity: 1 !important; transform: none !important; }

        @media (max-width: 768px) {
          [data-anim="left"], [data-anim="right"] { transform: none; }
        }
      `}</style>

      {/* --- HERO --- */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/custom.png"
            alt="UI/UX Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div data-anim="up">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
              UI/UX <span className="text-[#06b6d4]">Design</span>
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
              "We craft intuitive, engaging, and conversion-focused user experiences for web and mobile products. Our design-led approach ensures your product looks stunning and performs perfectly."
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+917095076699"
                className="group flex items-center space-x-3 px-8 py-4 bg-[#2F5D9B] text-white font-bold rounded-xl hover:bg-[#1e3a6d] hover:-translate-y-1 transition-all shadow-xl active:scale-95"
              >
                <span>Start Your Project</span>
                <Rocket className="group-hover:translate-x-2 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-7">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} triggered={statsTriggered} />
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-[#2F5D9B] text-center mb-14">
            Our UI / UX Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-gray-900 text-center mb-12">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-2 gap-7">
            {features.map((f) => (
              <FeatureItem key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-gray-900 text-center mb-12">
            Our Design Process
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5 relative">
            {process.map((step, i) => (
              <ProcessStep key={step} label={step} isLast={i === process.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-gray-900 text-center mb-12">
            Recent Work
          </h2>
          <div className="grid md:grid-cols-3 gap-7">
            {portfolio.map((p) => (
              <PortfolioItem key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-gray-900 text-center mb-12">
            Tools & Technologies
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {tools.map((t) => (
              <ToolCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>



      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-gray-900 text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <h2 data-anim="up" className="text-4xl font-extrabold text-gray-900 text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto">
            {faqs.map((f) => (
              <FaqItem key={f.question} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gradient-to-br from-[#2F5D9B] to-[#06b6d4]">
        <div className="max-w-6xl mx-auto px-5">
          <div
            data-anim="up"
            className="bg-white/10 backdrop-blur-md rounded-2xl px-10 py-12 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl border border-white/20"
          >
            <h3 className="text-2xl font-extrabold text-white">Want a design that stands out?</h3>
            <a
              href="tel:+917095076699"
              className="inline-block bg-white text-[#2F5D9B] font-bold px-8 py-4 rounded-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 whitespace-nowrap"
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