"use client";

import { Github, Linkedin, Twitter } from "lucide-react";
import { navLinks, socialLinks } from "@/data/portfolio";

const socialIcons: Record<string, React.ReactNode> = {
  github: <Github className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  twitter: <Twitter className="h-4 w-4" />,
};

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0]">

      {/* ===== 3D ABSTRACT ELEMENTS ===== */}

      {/* Large Soft Orb */}
      <div className="absolute -left-40 bottom-[-120px] w-[420px] h-[420px] rounded-full bg-[#dbeafe] shadow-[30px_30px_70px_rgba(0,0,0,0.08),-20px_-20px_40px_rgba(255,255,255,0.9)] animate-floatSlow" />

      {/* Floating Block */}
      <div className="absolute right-[-100px] top-[-60px] w-[260px] h-[180px] rounded-3xl bg-[#c7d2fe] rotate-12 shadow-[25px_25px_60px_rgba(0,0,0,0.12),-15px_-15px_30px_rgba(255,255,255,0.8)] animate-floatMedium" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">

        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="text-xl font-extrabold tracking-tight"
            style={{
              color: "#1e293b",
              textShadow: `
                0 1px 0 #ffffff,
                0 3px 12px rgba(0,0,0,0.15)
              `,
            }}
          >
            {"<"}
            <span className="text-indigo-600">Dev</span>
            {" />"}
          </a>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.slice(0, 5).map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social Icons */}
     <div className="flex gap-6 pt-6">
  {socialLinks.map((link) => (
    <a
      key={link.label}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-[8px_8px_20px_rgba(0,0,0,0.08),-6px_-6px_20px_rgba(255,255,255,0.9)] transition-all hover:-translate-y-1 hover:shadow-lg hover:bg-slate-100"
    >
      <span className="text-black">
        {socialIcons[link.icon]}
      </span>
    </a>
  ))}
</div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Gokulakrishnan.
            Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </div>

      {/* Floating Animations */}
      <style jsx>{`
        @keyframes floatSlow {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes floatMedium {
          0%,100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(12deg); }
        }

        .animate-floatSlow {
          animation: floatSlow 10s ease-in-out infinite;
        }
        .animate-floatMedium {
          animation: floatMedium 8s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}