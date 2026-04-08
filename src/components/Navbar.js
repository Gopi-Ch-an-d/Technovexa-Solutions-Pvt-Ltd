"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function Navbar({ scrolled, navLinks }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
        document.body.style.overflow = "";
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── Hamburger — mobile only ── */
        .ham-btn {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          background: transparent;
          z-index: 60;
          margin-left: auto;
          position: relative;
        }

        .ham-lines {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 24px;
        }

        .ham-line {
          display: block;
          height: 2px;
          border-radius: 2px;
          background: #1e293b;
          transition: transform 0.45s cubic-bezier(0.23, 1, 0.32, 1),
                      opacity 0.3s ease,
                      width 0.35s ease,
                      background 0.3s ease;
          transform-origin: center;
        }

        .ham-line-1 { width: 24px; }
        .ham-line-2 { width: 16px; transition-delay: 0.05s; }
        .ham-line-3 { width: 24px; }

        .ham-btn:hover .ham-line-2 { width: 24px; }

        .ham-btn.open .ham-line-1 {
          transform: translateY(7px) rotate(45deg);
          background: #06b6d4;
        }
        .ham-btn.open .ham-line-2 {
          opacity: 0;
          transform: scaleX(0);
          width: 0;
        }
        .ham-btn.open .ham-line-3 {
          transform: translateY(-7px) rotate(-45deg);
          background: #06b6d4;
        }

        /* ── Fullscreen overlay — mobile only ── */
        @media (min-width: 768px) {
          .fullmenu { display: none !important; }
          .ham-btn { display: none !important; }
        }

        .fullmenu {
          position: fixed;
          inset: 0;
          z-index: 90;
          background: #020617;
          display: flex;
          flex-direction: column;
          pointer-events: none;
          clip-path: circle(0% at calc(100% - 38px) 36px);
          transition: clip-path 0.65s cubic-bezier(0.77, 0, 0.18, 1);
        }

        .fullmenu.open {
          pointer-events: auto;
          clip-path: circle(150% at calc(100% - 38px) 36px);
        }

        .fullmenu-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .fullmenu-glow {
          position: absolute;
          top: -200px;
          right: -100px;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .fullmenu-inner {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 0 32px 32px;
        }

        .fullmenu-header {
          display: flex;
          align-items: center;
          height: 64px;
          flex-shrink: 0;
        }

        .fullmenu-logo {
          height: 36px;
          width: auto;
          object-fit: contain;
          filter: brightness(10);
          opacity: 0.9;
        }

        .fullmenu-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
        }

        .fullmenu-item {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .fullmenu.open .fullmenu-item:nth-child(1) { opacity: 1; transform: none; transition-delay: 0.25s; }
        .fullmenu.open .fullmenu-item:nth-child(2) { opacity: 1; transform: none; transition-delay: 0.32s; }
        .fullmenu.open .fullmenu-item:nth-child(3) { opacity: 1; transform: none; transition-delay: 0.39s; }
        .fullmenu.open .fullmenu-item:nth-child(4) { opacity: 1; transform: none; transition-delay: 0.46s; }

        .fullmenu-link {
          display: flex;
          align-items: center;
          padding: 14px 0;
          text-decoration: none;
          font-family: 'Rajdhani', sans-serif;
          font-size: clamp(28px, 8vw, 42px);
          font-weight: 700;
          color: rgba(255,255,255,0.75);
          letter-spacing: -0.01em;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: color 0.25s ease, padding-left 0.25s ease;
          line-height: 1;
          flex: 1;
        }

        .fullmenu-link:hover {
          color: #06b6d4;
          padding-left: 8px;
        }

        .fullmenu-chevron {
          flex-shrink: 0;
          color: rgba(255,255,255,0.3);
          transition: transform 0.35s ease, color 0.25s;
          margin-left: 16px;
        }
        .fullmenu-chevron.open {
          transform: rotate(180deg);
          color: #06b6d4;
        }

        .fullmenu-sub {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.23, 1, 0.32, 1);
          background: rgba(255,255,255,0.03);
          border-radius: 0 0 8px 8px;
        }
        .fullmenu-sub.open {
          max-height: 280px;
        }

        .fullmenu-sub-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.4);
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .fullmenu-sub-link::before {
          content: '';
          width: 4px;
          height: 4px;
          background: #06b6d4;
          border-radius: 50%;
          opacity: 0.5;
          transition: opacity 0.2s, transform 0.2s;
          flex-shrink: 0;
        }
        .fullmenu-sub-link:hover {
          color: #fff;
          padding-left: 20px;
        }
        .fullmenu-sub-link:hover::before {
          opacity: 1;
          transform: scale(1.5);
        }

        .fullmenu-cta {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease 0.5s, transform 0.5s ease 0.5s;
          flex-shrink: 0;
          padding-top: 28px;
        }
        .fullmenu.open .fullmenu-cta {
          opacity: 1;
          transform: none;
        }

        .fullmenu-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 32px;
          background: transparent;
          border: 1.5px solid rgba(6,182,212,0.5);
          color: #06b6d4;
          border-radius: 8px;
          font-family: 'Rajdhani', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s, color 0.25s, border-color 0.25s;
        }
        .fullmenu-cta-btn:hover {
          background: #06b6d4;
          color: #020617;
          border-color: #06b6d4;
        }

        .fullmenu-footer {
          opacity: 0;
          transition: opacity 0.5s ease 0.55s;
          flex-shrink: 0;
          padding-top: 16px;
        }
        .fullmenu.open .fullmenu-footer {
          opacity: 1;
        }
        .fullmenu-footer p {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          color: rgba(255,255,255,0.18);
          letter-spacing: 0.06em;
        }
      `}</style>

      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${isMenuOpen ? "bg-transparent border-transparent px-2" : "bg-white shadow-sm border-b border-gray-100 py-1"}`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-8 lg:px-12 xl:px-16 flex items-center h-16 sm:h-18 md:h-16 lg:h-18">

          {/* Logo */}
          <a href="/" className={`flex items-center cursor-pointer group flex-none transition-opacity duration-300 ${isMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
            <img
              src="/Technovexa-logo2.jpg"
              alt="Technovexa Solutions Pvt Ltd"
              className="h-10 sm:h-12 md:h-12 lg:h-14 w-auto object-contain transition-all duration-300 -ml-1 sm:-ml-2"
            />
          </a>

          {/* ── Desktop Navigation (md and above) ── */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8 ml-auto mr-4 lg:mr-6 xl:mr-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative group py-2"
                onMouseEnter={() => link.dropdown && setIsDropdownOpen(true)}
                onMouseLeave={() => link.dropdown && setIsDropdownOpen(false)}
              >
                <a
                  href={link.href}
                  className="flex items-center space-x-1 text-xs lg:text-sm font-bold tracking-tight text-slate-800 hover:text-[#2F5D9B] transition-all relative group"
                >
                  <span>{link.name}</span>
                  {link.dropdown && (
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                    />
                  )}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#2F5D9B] transition-all duration-300 group-hover:w-full" />
                </a>

                {link.dropdown && (
                  <div
                    className={`absolute top-full left-0 w-56 lg:w-64 bg-white border border-slate-100 shadow-xl rounded-xl py-3 lg:py-4 transition-all duration-300 ${
                      isDropdownOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <a href="/development" className="block px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-cyan-600 transition-all">Development</a>
                    <a href="/ui-ux"        className="block px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-cyan-600 transition-all">UI/UX</a>
                    <a href="/ai"           className="block px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-cyan-600 transition-all">AI Solutions</a>
                    <a href="/cloud"        className="block px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-cyan-600 transition-all">Cloud Services</a>
                    <a href="/crm"          className="block px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-cyan-600 transition-all">CRM Applications</a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button — Desktop */}
          <div className="hidden md:block flex-none">
            <a
              href="/#contact"
              className="px-4 lg:px-5 xl:px-6 py-1.5 lg:py-2 bg-cyan-500 text-white rounded-md text-[10px] lg:text-[11px] font-bold hover:bg-cyan-600 transition-all shadow-sm active:scale-95 uppercase tracking-wider"
            >
              Let's Talk
            </a>
          </div>

          {/* ── Hamburger — mobile only (hidden on md+) ── */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`ham-btn md:hidden ${isMenuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className="ham-lines">
              <span className="ham-line ham-line-1" />
              <span className="ham-line ham-line-2" />
              <span className="ham-line ham-line-3" />
            </span>
          </button>
        </div>
      </nav>

      {/* ── Fullscreen Overlay — mobile only (hidden via CSS on md+) ── */}
      <div className={`fullmenu ${isMenuOpen ? "open" : ""}`}>
        <div className="fullmenu-grid" />
        <div className="fullmenu-glow" />

        <div className="fullmenu-inner">
          <div className="fullmenu-header">
            <img src="/Technovexa-logo2.jpg" alt="Technovexa" className="fullmenu-logo" />
          </div>

          <nav className="fullmenu-nav">
            {navLinks.map((link) => (
              <div key={link.name} className="fullmenu-item">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <a
                    href={link.href}
                    className="fullmenu-link"
                    onClick={() => !link.dropdown && setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                  {link.dropdown && (
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
                    >
                      <ChevronDown
                        size={22}
                        className={`fullmenu-chevron ${isDropdownOpen ? "open" : ""}`}
                      />
                    </button>
                  )}
                </div>

                {link.dropdown && (
                  <div className={`fullmenu-sub ${isDropdownOpen ? "open" : ""}`}>
                    {[
                      { href: "/development", label: "Development" },
                      { href: "/ui-ux", label: "UI / UX" },
                      { href: "/ai", label: "AI Solutions" },
                      { href: "/cloud", label: "Cloud Services" },
                      { href: "/crm", label: "CRM Applications" },
                    ].map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="fullmenu-sub-link"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="fullmenu-cta">
            <a
              href="/#contact"
              className="fullmenu-cta-btn"
              onClick={() => setIsMenuOpen(false)}
            >
              Let's Talk →
            </a>
          </div>

          <div className="fullmenu-footer">
            <p>© 2026 TECHNOVEXA SOLUTIONS PVT LTD</p>
          </div>
        </div>
      </div>
    </>
  );
}