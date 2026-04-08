"use client";

import React, { useState, useEffect, useCallback } from "react";
import { 
  Monitor,
  Database,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChoose";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  // Optimized scroll listener to prevent redundant re-renders
  // setScrolled will only trigger a re-render if the state actually changes.
  // We use a threshold check inside handleScroll to be extra efficient.
  useEffect(() => {
    let ticking = false;
    let lastScrolledState = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20;
          if (isScrolled !== lastScrolledState) {
            setScrolled(isScrolled);
            lastScrolledState = isScrolled;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "#", dropdown: true },
    { name: "Contact Us", href: "/#contact" },
  ];

  const services = [
    {
      title: "Web Development",
      description: "Crafting modern, responsive, and high-performance web applications tailored to your business needs.",
      icon: <Monitor className="w-6 h-6" />,
      href: "/development",
    },
    {
      title: "Mobile Solutions",
      description: "Building intuitive and powerful mobile experiences for iOS and Android platforms.",
      icon: <Smartphone className="w-6 h-6" />,
      href: "/development",
    },
    {
      title: "Cloud Infrastructure",
      description: "Scalable and secure cloud solutions to optimize your business operations and data management.",
      icon: <Database className="w-6 h-6" />,
      href: "/cloud",
    },
    {
      title: "Cybersecurity",
      description: "Protecting your digital assets with advanced security protocols and continuous monitoring.",
      icon: <ShieldCheck className="w-6 h-6" />,
      href: "/security", // Note: /security doesn't exist yet, but following the pattern
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 flex flex-col">
      <Navbar scrolled={scrolled} navLinks={navLinks} />
      
      <main>
        <Hero />
        <About />
        <Services services={services} />
        <WhyChooseUs/>
        <Stats />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
