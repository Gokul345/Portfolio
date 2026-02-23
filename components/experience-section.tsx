"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, ChevronDown } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { WaveDivider } from "@/components/background-curves";

function TimelineEntry({
  experience,
  index,
  isLeft,
}: {
  experience: (typeof experiences)[0];
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative flex w-full items-start gap-8 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div
        className={`hidden w-full items-start gap-8 lg:flex ${
          isLeft ? "flex-row" : "flex-row-reverse"
        }`}
      >
        <div className="flex-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[15px_15px_30px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[20px_20px_40px_rgba(0,0,0,0.08)]">

            <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {experience.period}
            </div>

            <h3 className="mb-1 text-lg font-extrabold text-slate-900">
              {experience.title}
            </h3>

            <p className="mb-3 text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-blue-600">
              {experience.company}
            </p>

            <p className="mb-3 text-sm leading-relaxed text-slate-600">
              {experience.description}
            </p>

            <button
              onClick={() => setExpanded(!expanded)}
              className="mb-2 flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              {expanded ? "Show less" : "Show highlights"}
              <ChevronDown
                className={`h-3 w-3 transition-transform ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {expanded && (
              <ul className="space-y-1.5">
                {experience.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 shadow-md" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-[8px_8px_20px_rgba(0,0,0,0.25)]">
            <Briefcase className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1" />
      </div>

      {/* Mobile */}
      <div className="flex w-full items-start gap-4 lg:hidden">
        <div className="flex flex-col items-center">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-md">
            <Briefcase className="h-4 w-4" />
          </div>
        </div>
        <div className="flex-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {experience.period}
            </div>
            <h3 className="mb-1 text-lg font-extrabold text-slate-900">
              {experience.title}
            </h3>
            <p className="mb-3 text-sm font-semibold text-indigo-600">
              {experience.company}
            </p>
            <p className="mb-3 text-sm leading-relaxed text-slate-600">
              {experience.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <>
      <WaveDivider />

      <section
        id="experience"
        className="relative py-24 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0] overflow-hidden"
      >

        {/* ===== Minimal Right Side 3D Element ===== */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute right-[-120px] top-40 w-[380px] h-[380px]
            rounded-[60px]
            bg-gradient-to-br from-blue-200/60 to-indigo-300/50
            backdrop-blur-xl
            shadow-[30px_30px_80px_rgba(0,0,0,0.08)]
            opacity-40
            animate-float-slow"
          />
        </div>

        {/* Center Timeline Line */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden -translate-x-1/2 lg:block">
          <div className="h-full w-px bg-gradient-to-b from-transparent via-indigo-400 to-transparent opacity-40" />
        </div>

        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-20 text-center">
            <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Career
            </span>

            <h2 className="mb-4 text-4xl font-extrabold text-slate-900">
              Work Experience
            </h2>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              My professional journey building impactful web applications.
            </p>
          </div>

          <div className="relative flex flex-col gap-14">
            {experiences.map((exp, i) => (
              <TimelineEntry
                key={exp.company}
                experience={exp}
                index={i}
                isLeft={i % 2 === 0}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}