"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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

const services = [
  {
    title: "Web Development",
    description:
      "Custom websites and web applications built using modern frameworks with performance and security in mind.",
    image:
      "Web-Development.jpg",
    features: [
      "React, Angular, Vue.js",
      "Node.js, Python, PHP",
      "Progressive Web Apps",
      "Enterprise Solutions",
    ],
    href: "#",
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps optimized for speed, scalability, and performance.",
    image:
      "mobile_dev.png",
    features: [
      "Android & iOS",
      "React Native & Flutter",
      "App Store Deployment",
      "Maintenance & Support",
    ],
    href: "#",
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Scalable and secure e-commerce platforms designed to boost online sales and customer experience.",
    image:
      "e-comm.png",
    features: [
      "WooCommerce & Shopify",
      "Custom E-Commerce Development",
      "Payment Gateway Integration",
      "Order & Inventory Management",
    ],
    href: "#",
  },
  {
    title: "API Integration",
    description:
      "Seamless integration of third-party and custom APIs to connect systems and automate workflows.",
    image:
      "http://technovexasolutions.com/wp-content/uploads/2026/01/API-Integration-Top-5-Must-Haves-in-the-Future-of-APIs-1.png",
    features: [
      "REST & GraphQL APIs",
      "Payment & SMS APIs",
      "Third-Party Integrations",
      "Secure Data Exchange",
    ],
    href: "#",
  },
];

const processSteps = [
  {
    number: 1,
    title: "Discovery & Planning",
    description:
      "We analyze requirements, define scope, and create a detailed project roadmap.",
  },
  {
    number: 2,
    title: "Design & Prototyping",
    description:
      "Our designers create intuitive user interfaces and interactive prototypes.",
  },
  {
    number: 3,
    title: "Development",
    description:
      "Our developers build the solution using modern technologies and best practices.",
  },
  {
    number: 4,
    title: "Testing & QA",
    description:
      "Rigorous testing ensures the solution is bug-free and performs optimally.",
  },
  {
    number: 5,
    title: "Deployment & Support",
    description:
      "We deploy the solution and provide ongoing maintenance and support.",
  },
];

export default function DevelopmentServicesPage() {
  const stepsRef = useRef([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    stepsRef.current.forEach((el) => el && observer.observe(el));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={`${montserrat.className} selection:bg-cyan-100`}>
      <Navbar scrolled={scrolled} navLinks={navLinks} />

      <main className="bg-white text-[#333]">
        {/* --- HERO --- */}
        <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="custom.png"
              alt="Development Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[1px]" />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="animate-[fadeInUp_0.8s_ease-out]">
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
                Development <span className="text-[#06b6d4]">Services</span>
              </h1>
              <div className="w-20 h-1.5 bg-[#2F5D9B] mx-auto mt-6 rounded-full" />
            </div>
          </div>
        </section>

        {/* --- STRATEGIC OVERVIEW / CTA --- */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-[fadeInUp_1s_ease-out]">
              <p className="text-lg md:text-xl text-slate-500 leading-relaxed italic">
                "We build scalable, secure, and high-performance software solutions tailored to modern business needs. Our expert team transforms ideas into powerful digital products that drive growth and innovation."
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#services"
                  className="group flex items-center space-x-3 px-8 py-4 bg-[#2F5D9B] text-white font-bold rounded-xl hover:bg-[#1e3a6d] hover:-translate-y-1 transition-all shadow-xl active:scale-95"
                >
                  <span>Explore Solutions</span>
                  <Rocket className="group-hover:translate-x-2 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-20 bg-[#f8f9fc]">
          <div className="max-w-6xl mx-auto px-5">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#2F5D9B] inline-block relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-2.5 after:w-16 after:h-1 after:bg-[#2F5D9B] after:rounded">
                Our Development Services
              </h2>
              <p className="mt-6 max-w-2xl mx-auto text-[#666] text-lg">
                We offer comprehensive software development solutions to help
                businesses thrive in the digital era.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, i) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="block no-underline text-inherit group"
                >
                  <div
                    className="relative bg-white rounded-2xl p-6 text-center cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] mx-auto max-w-[280px] h-full flex flex-col animate-[fadeInUp_0.8s_ease-out_both]"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[1] before:absolute before:inset-0 before:bg-[rgba(47,93,155,0.85)] before:z-[2]"
                      style={{ backgroundImage: `url('${service.image}')` }}
                    />

                    <div className="relative z-[3] flex flex-col h-full">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-white flex items-center justify-center overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)]">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-16 h-16 object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-bold mb-2 text-[#2F5D9B] transition-colors duration-300 group-hover:text-white">
                        {service.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-[#666] mb-4 transition-colors duration-300 group-hover:text-[#e0e0e0] line-clamp-3">
                        {service.description}
                      </p>
                      <ul className="text-left mt-auto space-y-1.5 transition-colors duration-300 group-hover:text-[#e0e0e0]">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="text-[12px] flex items-center gap-2"
                          >
                            <svg
                              className="text-[#2F5D9B] w-3 h-3 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#2F5D9B] inline-block relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-2.5 after:w-16 after:h-1 after:bg-[#2F5D9B] after:rounded">
                Our Development Process
              </h2>
              <p className="mt-6 max-w-2xl mx-auto text-[#666] text-lg">
                We follow a structured, agile methodology to deliver
                high-quality software on time and within budget.
              </p>
            </div>

            <div className="relative flex flex-wrap lg:flex-nowrap justify-between gap-10">
              <div className="hidden lg:block absolute top-10 left-0 right-0 h-[3px] bg-[#e0e0e0] z-[1]" />

              {processSteps.map((step, i) => (
                <div
                  key={step.number}
                  ref={(el) => (stepsRef.current[i] = el)}
                  className="flex-1 min-w-[160px] text-center relative z-[2]"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "opacity 0.5s ease, transform 0.5s ease",
                  }}
                >
                  <div className="group">
                    <div className="w-20 h-20 bg-[#2F5D9B] text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-5 shadow-[0_10px_20px_rgba(47,93,155,0.2)] transition-all duration-300 group-hover:bg-[#3d7ccb] group-hover:scale-110 cursor-pointer select-none">
                      {step.number}
                    </div>
                    <h4 className="text-xl font-bold text-[#2F5D9B] mb-2">
                      {step.title}
                    </h4>
                    <p className="text-[#666] max-w-[250px] mx-auto text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
