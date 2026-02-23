"use client";

import { useEffect, useState } from "react";

export function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 pt-28 overflow-hidden bg-[#eef2f7]"
    >
      {/* ===== Background Gradient ===== */}
      <div className="absolute inset-0 -z-50 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0]" />

      {/* ===== Abstract Clay 3D Shapes (UNCHANGED as requested) ===== */}

      {/* Large Ring */}
      <div className="absolute right-[-200px] top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#dbeafe] shadow-[40px_40px_80px_rgba(0,0,0,0.15),-20px_-20px_40px_rgba(255,255,255,0.7)]" />

      {/* Inner Circle */}
      <div className="absolute right-[-20px] top-[35%] w-[240px] h-[240px] rounded-full bg-[#bfdbfe] shadow-[25px_25px_60px_rgba(0,0,0,0.15),-15px_-15px_30px_rgba(255,255,255,0.6)]" />

      {/* Floating Rounded Block */}
      <div className="absolute right-[120px] top-[65%] w-[170px] h-[130px] rounded-3xl bg-[#c7d2fe] shadow-[30px_30px_70px_rgba(0,0,0,0.18),-15px_-15px_30px_rgba(255,255,255,0.6)] rotate-12" />

      {/* Accent Sphere */}
      <div className="absolute right-[40px] top-[30%] w-[90px] h-[90px] rounded-full bg-[#6366f1] shadow-[20px_20px_50px_rgba(0,0,0,0.25)]" />

      {/* ===== Content Layout ===== */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 items-center">

        {/* ===== LEFT TEXT BLOCK ===== */}
        <div
          className={`flex flex-col justify-center max-w-xl transition-all duration-700 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Name */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            <span
              style={{
                color: "#1e293b",
                textShadow: `
                  0 1px 0 #e2e8f0,
                  0 2px 0 #e2e8f0,
                  0 3px 12px rgba(0,0,0,0.15)
                `,
              }}
            >
              GOKULA
            </span>
            <br />
            <span
              style={{
                color: "#4f46e5",
                textShadow: `
                  0 1px 0 #c7d2fe,
                  0 2px 0 #c7d2fe,
                  0 3px 12px rgba(0,0,0,0.18)
                `,
              }}
            >
              KRISHNAN.V
            </span>
          </h1>

          {/* Role */}
          <p className="mt-5 text-base font-semibold tracking-wide text-indigo-600 uppercase">
            Software Developer
          </p>

          {/* Description */}
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Building scalable software systems and AI-driven solutions
            with clean architecture and production-focused engineering.
          </p>

          {/* Stats */}
          <div className="flex gap-16 mt-10">
            {[
              { value: "2+", label: "Years Experience" },
              { value: "5+", label: "Projects Delivered" },
              { value: "2+", label: "Clients Worked With" },
            ].map((item, index) => (
              <div key={index}>
                <h3 className="text-2xl font-bold text-slate-900">
                  {item.value}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ===== RIGHT SIDE EMPTY COLUMN FOR BALANCE ===== */}
        <div />

      </div>
    </section>
  );
}