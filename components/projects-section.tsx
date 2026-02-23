"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Github } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { WaveDivider } from "@/components/background-curves";

/* =========================
   Project Card
========================= */
function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: Project;
  onSelect: (p: Project) => void;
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
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      className={`group cursor-pointer transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[15px_15px_30px_rgba(0,0,0,0.08),-8px_-8px_20px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[25px_25px_50px_rgba(0,0,0,0.15)]">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="mb-3 text-lg font-semibold text-slate-900">
            {project.title}
          </h3>

          <p className="line-clamp-2 text-sm text-slate-600">
            {project.shortDescription}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================
   Modal
========================= */
function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsOpen(true));
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 200);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition duration-200 ${
        isOpen ? "bg-black/30 backdrop-blur-sm" : "bg-transparent"
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={`relative w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl transition-all duration-200 ${
          isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="relative aspect-video overflow-hidden rounded-t-2xl">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {project.title}
          </h2>

          <p className="mb-6 text-sm leading-relaxed text-slate-600">
            {project.description}
          </p>

          <div className="mb-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="text-xs bg-slate-100 text-slate-700 border border-slate-200"
              >
                {tech}
              </Badge>
            ))}
          </div>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
            >
              <Github className="h-4 w-4" />
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================
   Section
========================= */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <>
      <WaveDivider />

      <section
        id="projects"
        className="relative py-32 overflow-hidden bg-[#eef2f7]"
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 -z-50 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0]" />

        {/* ===== Subtle Clay Micro 3D Elements ===== */}

        {/* Top Left Mini Orb */}
        <div className="absolute left-[60px] top-[120px] w-[120px] h-[120px] rounded-full bg-[#dbeafe] shadow-[20px_20px_40px_rgba(0,0,0,0.12),-10px_-10px_25px_rgba(255,255,255,0.7)]" />

        {/* Mid Left Soft Circle */}
        <div className="absolute left-[140px] top-[300px] w-[70px] h-[70px] rounded-full bg-[#bfdbfe] shadow-[15px_15px_30px_rgba(0,0,0,0.12),-8px_-8px_20px_rgba(255,255,255,0.6)]" />

        {/* Top Right Accent Sphere */}
        <div className="absolute right-[100px] top-[160px] w-[90px] h-[90px] rounded-full bg-[#6366f1] shadow-[18px_18px_40px_rgba(0,0,0,0.18)]" />

        {/* Mid Right Floating Block */}
        <div className="absolute right-[160px] top-[380px] w-[110px] h-[80px] rounded-2xl bg-[#c7d2fe] rotate-12 shadow-[20px_20px_45px_rgba(0,0,0,0.15),-10px_-10px_25px_rgba(255,255,255,0.6)]" />

        {/* Bottom Corner Mini Orb (Safe from bottom) */}
        <div className="absolute right-[80px] bottom-[220px] w-[100px] h-[100px] rounded-full bg-[#dbeafe] shadow-[18px_18px_35px_rgba(0,0,0,0.12),-8px_-8px_20px_rgba(255,255,255,0.6)]" />

        {/* ===== Content ===== */}
        <div className="relative z-10 mx-auto max-w-6xl px-6">

          <div className="mb-20 max-w-2xl">
            <h2 className="mb-6 text-4xl sm:text-5xl font-extrabold text-slate-900">
              Featured <span className="text-indigo-600">Projects</span>
            </h2>

            <p className="text-lg text-slate-600">
              Production-ready applications built with scalability,
              security, and performance in mind.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}