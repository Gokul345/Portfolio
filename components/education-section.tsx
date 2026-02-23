"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, Award } from "lucide-react";
import { education } from "@/data/portfolio";
import { WaveDivider } from "@/components/background-curves";

export function EducationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
    <>
      <WaveDivider />

      <section
        id="education"
        ref={ref}
        className="relative py-24 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0]"
      >
        <div className="mx-auto max-w-4xl px-6">

          {/* Header */}
          <div className="mb-20 text-center">
            <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Education
            </span>

            <h2
              className="mb-4 text-4xl font-extrabold"
              style={{
                color: "#1e293b",
                textShadow: `
                  0 2px 0 #ffffff,
                  0 3px 18px rgba(0,0,0,0.15)
                `,
              }}
            >
              Academic Journey
            </h2>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              Continuous learning is at the core of my growth as a developer.
            </p>
          </div>

          {/* Cards */}
          <div className="space-y-8">
            {education.map((edu, i) => (
              <div
                key={edu.degree}
                className={`flex items-start gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-[15px_15px_30px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.9)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[20px_20px_40px_rgba(0,0,0,0.08)] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-[8px_8px_20px_rgba(0,0,0,0.25)]">
                  {edu.certification ? (
                    <Award className="h-6 w-6" />
                  ) : (
                    <GraduationCap className="h-6 w-6" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3
                    className="text-lg font-extrabold"
                    style={{
                      color: "#1e293b",
                      textShadow: `
                        0 1px 0 #ffffff,
                        0 2px 0 #e2e8f0,
                        0 3px 10px rgba(0,0,0,0.12)
                      `,
                    }}
                  >
                    {edu.degree}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-indigo-600">
                    {edu.institution}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {edu.period}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}