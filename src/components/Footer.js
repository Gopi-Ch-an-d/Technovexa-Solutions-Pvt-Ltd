"use client";

import { useEffect, useRef } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  // { name: "Blogs", href: "/blogs" },
  { name: "About", href: "/about" },
  { name: "Contact Us", href: "/#contact" },
];

const SERVICES = [
  { name: "Development", href: "/development" },
  { name: "UI / UX", href: "/ui-ux" },
  { name: "AI Solutions", href: "/ai" },
  { name: "Cloud Services", href: "/cloud" },
  { name: "CRM Applications", href: "/crm" },
];

export default function Footer() {
  const canvasRef = useRef(null);
  const auroraRef = useRef(null);
  const gridRef = useRef(null);

  /* ── Aurora / glow blobs ── */
  useEffect(() => {
    const canvas = auroraRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let id;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const blobs = [
      { x: 0.15, y: 0.3, rx: 0.35, ry: 0.5, r: 0, g: 180, b: 210, phase: 0 },
      { x: 0.7,  y: 0.6, rx: 0.4,  ry: 0.45, r: 80, g: 60, b: 220, phase: 2 },
      { x: 0.5,  y: 0.1, rx: 0.5,  ry: 0.35, r: 0, g: 200, b: 180, phase: 4 },
    ];

    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { width: W, height: H } = canvas;

      blobs.forEach((b) => {
        const dx = Math.sin(t + b.phase) * 0.06;
        const dy = Math.cos(t * 0.7 + b.phase) * 0.04;
        const cx = (b.x + dx) * W;
        const cy = (b.y + dy) * H;
        const alpha = 0.055 + Math.sin(t * 1.3 + b.phase) * 0.02;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.rx * W);
        grad.addColorStop(0, `rgba(${b.r},${b.g},${b.b},${alpha})`);
        grad.addColorStop(1, `rgba(${b.r},${b.g},${b.b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, b.rx * W, b.ry * H, t * 0.1 + b.phase, 0, Math.PI * 2);
        ctx.fill();
      });

      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);

  /* ── Animated perspective grid ── */
  useEffect(() => {
    const canvas = gridRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let id;
    let offset = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      offset = (offset + 0.3) % 60;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { width: W, height: H } = canvas;
      const vx = W / 2, vy = H * 0.18;

      ctx.strokeStyle = "rgba(6,182,212,0.07)";
      ctx.lineWidth = 0.8;

      // vertical lines fanning from vanishing point
      for (let x = -W; x <= W * 2; x += 60) {
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      // horizontal lines with perspective scroll
      const steps = 14;
      for (let i = 0; i < steps; i++) {
        const t = (i / steps + offset / (60 * steps));
        const ease = t * t;
        const y = vy + ease * (H - vy);
        const spread = ease * W * 1.6;
        const alpha = ease * 0.12;
        ctx.strokeStyle = `rgba(6,182,212,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(vx - spread, y);
        ctx.lineTo(vx + spread, y);
        ctx.stroke();
      }

      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);

  /* ── Particle network ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let id;
    const particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.5 + 0.4,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = performance.now() * 0.001;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const alpha = 0.12 * (1 - dist / 110);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6,182,212,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        const glow = 0.25 + Math.sin(time * 1.5 + p.pulse) * 0.12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6,182,212,${glow})`;
        ctx.fill();

        // tiny bright core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,240,255,${glow * 0.6})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <footer className="footer-wrapper">
      <div className="footer-main">
        {/* Layer 1 – aurora blobs */}
        <canvas ref={auroraRef} className="bg-canvas aurora-canvas" />
        {/* Layer 2 – perspective grid */}
        <canvas ref={gridRef}   className="bg-canvas grid-canvas" />
        {/* Layer 3 – particle network */}
        <canvas ref={canvasRef} className="bg-canvas particle-canvas" />

        {/* Scanline overlay */}
        <div className="scanlines" />

        <div className="footer-container">
          <div className="footer-grid">
            {/* Column 1 */}
            <div className="footer-col about-col">
              <div className="footer-logo">
                <img src="/Technovexa-logo2.jpg" alt="Technovexa Logo" />
              </div>
              <p className="footer-desc">
                We provide end-to-end development services covering Web Applications,
                Mobile Apps, AI-powered solutions, and UI/UX design and CRM Applications.
              </p>
              <div className="social-links">
                {[
                  { label: "Facebook", d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                  { label: "LinkedIn", d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" },
                  { label: "X", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                ].map(({ label, d }) => (
                  <a key={label} href="#" className="social-icon" aria-label={label}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
                  </a>
                ))}
                {/* Instagram */}
                <a href="#" className="social-icon" aria-label="Instagram">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2 */}
            <div className="footer-col">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                {QUICK_LINKS.map((l) => (
                  <li key={l.name}><a href={l.href}>{l.name}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div className="footer-col">
              <h3 className="footer-title">Services</h3>
              <ul className="footer-links">
                {SERVICES.map((s) => (
                  <li key={s.name}><a href={s.href}>{s.name}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 4 */}
            <div className="footer-col contact-col">
              <h3 className="footer-title">Get In Touch</h3>
              <ul className="contact-info">
                <li><Mail className="info-icon" size={20}/><span>info@technovexa.com</span></li>
                <li>
                  <Phone className="info-icon" size={20}/>
                  <a href="tel:+917095076699">+91 7095076699</a>
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" className="info-icon" style={{flexShrink:0,marginTop:3}}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03a11.811 11.811 0 011.592 5.92L0 24l6.117-1.605a11.803 11.803 0 005.925 1.588h.005c6.631 0 12.026-5.396 12.029-12.03a11.847 11.847 0 00-3.527-8.511z"/>
                  </svg>
                  <a href="https://wa.me/917095076699" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
                </li>
                <li>
                  <MapPin className="info-icon" size={20}/>
                  <span>4th Floor, Urban Blocks Business Center, Plot No.46, Chaitanya Enclave, Khajaguda, Hyderabad, Telangana 500104</span>
                </li>
              </ul>
            </div>

            {/* Column 5 */}
            <div className="footer-col">
              <h3 className="footer-title">Opening Hours</h3>
              <div className="hours-item">
                <Clock className="info-icon" size={20}/>
                <div>
                  <p className="hours-label">Mon – Fri: 09:00 A.M –</p>
                  <p className="hours-label">09:00 P.M</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p className="copyright-text">© {new Date().getFullYear()} Technovexa Solutions. All rights reserved.</p>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        .footer-wrapper {
          font-family: 'DM Sans', sans-serif;
          width: 100%;
          background: #000;
          color: #fff;
        }

        .footer-main {
          position: relative;
          padding: 80px 0 20px;
          overflow: hidden;
          background: #040810;
        }

        /* ── canvas layers ── */
        .bg-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .aurora-canvas   { z-index: 1; }
        .grid-canvas     { z-index: 2; }
        .particle-canvas { z-index: 3; }

        /* ── scanline texture ── */
        .scanlines {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,0,0,0.08) 3px,
            rgba(0,0,0,0.08) 4px
          );
        }

        /* ── glowing top border ── */
        .footer-main::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #06b6d4 40%, #7c3aed 60%, transparent);
          animation: borderPulse 4s ease-in-out infinite;
          z-index: 5;
        }
        @keyframes borderPulse {
          0%,100% { opacity: 0.4; }
          50%      { opacity: 1; }
        }

        .footer-container {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 6;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.5fr 1.2fr;
          gap: 40px;
          margin-bottom: 60px;
        }
        @media (max-width: 1200px) {
          .footer-grid { grid-template-columns: repeat(3,1fr); }
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: repeat(2,1fr); }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr; }
          .footer-container { padding: 0 20px; }
        }

        .footer-logo { margin-bottom: 24px; }
        .footer-logo img { height: 50px; width: auto; filter: brightness(1.2); }

        .footer-desc {
          font-size: 14px;
          line-height: 1.7;
          color: #94a3b8;
          margin-bottom: 24px;
          max-width: 300px;
        }

        .social-links { display: flex; gap: 12px; }
        .social-icon {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .social-icon::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(6,182,212,0.3), transparent 70%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .social-icon:hover::before { opacity: 1; }
        .social-icon:hover {
          background: #06b6d4;
          border-color: #06b6d4;
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(6,182,212,0.4);
        }

        .footer-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 24px;
          position: relative;
          display: inline-block;
          letter-spacing: 0.04em;
        }
        .footer-title::after {
          content: '';
          position: absolute;
          left: 0; bottom: -8px;
          width: 40px; height: 2px;
          background: linear-gradient(90deg, #06b6d4, #7c3aed);
          animation: lineShimmer 3s ease-in-out infinite;
        }
        @keyframes lineShimmer {
          0%,100% { width: 40px; }
          50%      { width: 60px; }
        }

        .footer-links { list-style: none; padding: 0; margin: 0; }
        .footer-links li { margin-bottom: 12px; }
        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 14px;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .footer-links a::before {
          content: '›';
          color: #06b6d4;
          opacity: 0;
          transform: translateX(-6px);
          transition: all 0.3s ease;
          font-size: 16px;
        }
        .footer-links a:hover {
          color: #fff;
          padding-left: 4px;
          text-shadow: 0 0 12px rgba(6,182,212,0.5);
        }
        .footer-links a:hover::before { opacity: 1; transform: translateX(0); }

        .contact-info { list-style: none; padding: 0; }
        .contact-info li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 20px;
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.5;
          transition: color 0.3s;
        }
        .contact-info li:hover { color: #cbd5e1; }
        .contact-info a { color: #94a3b8; text-decoration: none; transition: color 0.3s; }
        .contact-info a:hover { color: #fff; }
        .info-icon { color: #06b6d4; flex-shrink: 0; margin-top: 3px; }

        .hours-item {
          display: flex;
          gap: 12px;
          color: #94a3b8;
          font-size: 14px;
        }
        .hours-label { margin: 0; line-height: 1.4; }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding: 24px 40px 28px;
          position: relative;
          z-index: 6;
        }
        .footer-bottom-inner {
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .copyright-text {
          font-size: 13px;
          color: #ffffff;
          margin: 0;
          letter-spacing: 0.02em;
        }
        @media (max-width: 480px) {
          .footer-bottom { padding: 24px 20px; }
        }
      `}</style>
    </footer>
  );
}