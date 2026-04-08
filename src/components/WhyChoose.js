import { useEffect } from "react";
import {
  ShieldCheck,
  Zap,
  Users,
  HeadphonesIcon,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Scroll-reveal hook (Standardized)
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
      { threshold: 0.15 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted & Reliable",
    description:
      "We deliver on our promises with transparency and integrity at every step of your project journey.",
    color: "#0ea5e9",
    bg: "#f0f9ff",
    anim: "left",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Agile processes and an experienced team ensure your solutions are delivered on time, every time.",
    color: "#e06b2d",
    bg: "#fff8f4",
    anim: "up",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Our specialists bring deep domain knowledge across technology, staffing, training, and visa services.",
    color: "#8b5cf6",
    bg: "#f5f3ff",
    anim: "right",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description:
      "Round-the-clock client support ensures you're never left without answers or assistance.",
    color: "#10b981",
    bg: "#f0fdf4",
    anim: "left",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description:
      "A strong track record of successful placements, projects, and satisfied clients across the USA and India.",
    color: "#e06b2d",
    bg: "#fff8f4",
    anim: "up",
  },
  {
    icon: CheckCircle,
    title: "End-to-End Solutions",
    description:
      "From staffing and training to visa processing — we handle everything under one roof.",
    color: "#0ea5e9",
    bg: "#f0f9ff",
    anim: "right",
  },
];

export default function WhyChooseUs() {
  useScrollReveal();

  return (
    <section
      id="why-choose-us"
      className="py-24 bg-white relative overflow-hidden"
    >
      <style jsx>{`
        [data-anim] {
          opacity: 0;
          transition:
            opacity 0.8s ease,
            transform 0.8s ease;
        }
        [data-anim="left"] {
          transform: translateX(-50px);
        }
        [data-anim="right"] {
          transform: translateX(50px);
        }
        [data-anim="up"] {
          transform: translateY(50px);
        }
        [data-anim].revealed {
          opacity: 1 !important;
          transform: none !important;
        }

        @keyframes float {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(15px, -15px);
          }
        }
        .bg-float {
          animation: float 10s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none bg-float opacity-50"
        style={{
          background: "radial-gradient(circle, #fff8f4 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none bg-float opacity-50"
        style={{
          background: "radial-gradient(circle, #f0f9ff 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
          animationDelay: "2s",
        }}
      />

      <div className="container mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div
          className="flex flex-col items-center text-center mb-16"
          data-anim="up"
        >
          <span
            className="inline-block px-5 py-2 rounded-full font-semibold text-sm uppercase tracking-widest mb-4 transition-all duration-300 hover:scale-105"
            style={{
              color: "#2F5D9B",
              border: "1.5px solid #2F5D9B",
              background: "#f0f9ff",
            }}
          >
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight max-w-2xl">
            Reasons to Partner With{" "}
            <span style={{ color: "#0ea5e9" }}>
              Technovexa Solutions Pvt Ltd
            </span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl text-base leading-relaxed">
            We go beyond service delivery — we build long-term partnerships
            rooted in trust, innovation, and measurable outcomes.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                data-anim={item.anim}
                style={{ transitionDelay: `${i * 100}ms` }}
                className="group relative rounded-2xl p-8 border border-slate-100 bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"
                  style={{ background: item.color }}
                />

                {/* Icon Container */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-sm group-hover:shadow-md"
                  style={{ background: item.bg }}
                >
                  <Icon
                    className="w-8 h-8 transition-transform duration-500"
                    style={{ color: item.color }}
                  />
                </div>

                {/* Text */}
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-[#0ea5e9] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600 transition-colors duration-300">
                  {item.description}
                </p>

                {/* Hover indicator link style (optional visual cue) */}
                <div
                  className="mt-6 flex items-center text-[10px] uppercase font-bold tracking-widest transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                  style={{ color: item.color }}
                >
                  Excellence Verified
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
