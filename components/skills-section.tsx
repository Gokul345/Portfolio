"use client";

import { useEffect, useRef, useState } from "react";
import { Layout, Server, Wrench, Palette } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/portfolio";
import { WaveDivider } from "@/components/background-curves";

const iconMap: Record<string, React.ReactNode> = {
  layout: <Layout className="h-5 w-5" />,
  server: <Server className="h-5 w-5" />,
  wrench: <Wrench className="h-5 w-5" />,
  palette: <Palette className="h-5 w-5" />,
};

/* =========================
   Skill Card (Equal Size)
========================= */
function SkillCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rounded-2xl border border-slate-200 bg-white p-8 
      shadow-[20px_20px_50px_rgba(0,0,0,0.08),-10px_-10px_30px_rgba(255,255,255,0.8)]
      transition-all duration-500 hover:-translate-y-3 
      hover:shadow-[30px_30px_70px_rgba(0,0,0,0.12)]
      ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg">
          {iconMap[category.icon]}
        </div>

        <h3 className="text-xl font-bold text-slate-900">
          {category.title}
        </h3>
      </div>

      {/* Skills */}
      <div className="space-y-6">
        {category.skills.map((skill) => (
          <div key={skill.name}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">
                {skill.name}
              </span>
              <span className="text-sm font-semibold text-indigo-600">
                {skill.level}%
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-1000"
                style={{
                  width: visible ? `${skill.level}%` : "0%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================
   Skills Section
========================= */
export function SkillsSection() {
  return (
    <>
      <WaveDivider />

      <section
        id="skills"
        className="relative py-32 overflow-hidden bg-[#eef2f7]"
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 -z-50 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0]" />

        {/* ===== Subtle 3D Clay Background ===== */}

        {/* Left Floating Orb */}
        <div className="absolute left-[-180px] top-24 w-[480px] h-[480px] rounded-full bg-[#dbeafe] shadow-[40px_40px_80px_rgba(0,0,0,0.08),-20px_-20px_40px_rgba(255,255,255,0.8)]" />

        {/* Right Floating Block (Safe from Bottom) */}
        <div className="absolute right-[-120px] bottom-[220px] w-[380px] h-[260px] rounded-3xl bg-[#c7d2fe] rotate-12 shadow-[30px_30px_70px_rgba(0,0,0,0.1),-15px_-15px_30px_rgba(255,255,255,0.6)]" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-6xl px-6">

          <div className="mb-20 text-center">
            <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Expertise
            </span>

            <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900">
              Skills & <span className="text-indigo-600">Technologies</span>
            </h2>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              A refined technical toolkit built through real-world projects.
            </p>
          </div>

          {/* Equal Size Grid */}
          <div className="grid gap-10 md:grid-cols-3">
            {skillCategories.map((cat, i) => (
              <SkillCard key={cat.title} category={cat} index={i} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}