"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Cpu, Gauge, Layers } from "lucide-react";
import { WaveDivider } from "@/components/background-curves";

const values = [
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "Structured Engineering",
    description:
      "Building modular, scalable systems with clean architecture and maintainable code.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Applied AI",
    description:
      "Integrating machine learning models into real-world applications with practical performance focus.",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Full-Stack Ownership",
    description:
      "Handling frontend, backend, APIs, and deployment with end-to-end responsibility.",
  },
  {
    icon: <Gauge className="h-5 w-5" />,
    title: "Optimization Mindset",
    description:
      "Improving performance, refining workflows, and eliminating inefficiencies at every layer.",
  },
];

export function AboutSection() {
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
        id="about"
        ref={ref}
        className="relative py-24 bg-[#eef2f7] overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-6 space-y-16">

          {/* ===== TOP ROW (Robot + About Text) ===== */}
          <div className="flex flex-col gap-16 lg:flex-row lg:items-start">

            {/* ROBOT (unchanged position) */}
            <div
              className={`flex flex-1 justify-center transition-all duration-700 ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
            >
              <div className="relative h-[380px] w-[280px] flex items-center justify-center">

                {/* Head */}
                <div className="absolute top-0 w-40 h-40 rounded-3xl bg-[#dbeafe]
                  shadow-[25px_25px_60px_rgba(0,0,0,0.1),-15px_-15px_40px_rgba(255,255,255,0.9)]
                  animate-float-main flex items-center justify-center">

                  <div className="flex gap-6">
                    <div className="w-5 h-5 rounded-full bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.7)] animate-float-accent" />
                    <div className="w-5 h-5 rounded-full bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.7)] animate-float-accent" />
                  </div>
                </div>

                {/* Body */}
                <div className="absolute top-[150px] w-44 h-32 rounded-2xl bg-[#bfdbfe]
                  shadow-[20px_20px_50px_rgba(0,0,0,0.1),-10px_-10px_30px_rgba(255,255,255,0.8)]
                  animate-float-inner" />

                {/* Arms */}
                <div className="absolute top-[170px] -left-8 w-10 h-24 rounded-xl bg-[#c7d2fe]
                  shadow-[15px_15px_30px_rgba(0,0,0,0.1)]
                  animate-float-inner" />

                <div className="absolute top-[170px] -right-8 w-10 h-24 rounded-xl bg-[#c7d2fe]
                  shadow-[15px_15px_30px_rgba(0,0,0,0.1)]
                  animate-float-inner" />

                {/* Antenna */}
                <div className="absolute -top-6 w-3 h-8 bg-indigo-500 rounded-full" />
                <div className="absolute -top-14 w-6 h-6 bg-indigo-600 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.6)] animate-float-accent" />
              </div>
            </div>

            {/* ABOUT TEXT (unchanged position) */}
            <div className="flex-1 space-y-6">
              <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-600">
                About Me
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Crafting Intelligent Digital Systems
              </h2>

              <p className="text-lg leading-relaxed text-slate-600">
                I build scalable applications and integrate AI systems into
                production-grade software. My focus is clean architecture,
                performance, and structured engineering practices.
              </p>

              <p className="text-lg leading-relaxed text-slate-600">
                From backend APIs to deployment pipelines, I take ownership
                of systems end-to-end with an optimization-first mindset.
              </p>
            </div>
          </div>

          {/* ===== VALUE CARDS START BELOW ROBOT ===== */}
          <div className="flex gap-6 justify-between">

            {values.map((val) => (
              <div
                key={val.title}
                className="w-[260px] rounded-2xl border border-slate-200 bg-white p-6
                shadow-[15px_15px_30px_rgba(0,0,0,0.06),-8px_-8px_20px_rgba(255,255,255,0.9)]
                transition-all duration-300 hover:-translate-y-2 
                hover:shadow-[20px_20px_40px_rgba(0,0,0,0.1)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-md">
                  {val.icon}
                </div>

                <h4 className="mb-3 text-base font-bold text-slate-900">
                  {val.title}
                </h4>

                <p className="text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>
    </>
  );
}