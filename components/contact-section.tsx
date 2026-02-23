"use client";

import { useState, useEffect, useRef } from "react";
import { Github, Linkedin } from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { WaveDivider } from "@/components/background-curves";

const socialIcons: Record<string, React.ReactNode> = {
  github: <Github className="h-5 w-5" />,
  linkedin: <Linkedin className="h-5 w-5" />,
};

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true); // keep true to avoid animation bugs

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!form.name || !form.email || !form.message) {
      setError("All fields are required");
      return;
    }

    try {
      setSending(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSubmitted(false), 4000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <WaveDivider />

      <section
        id="contact"
        ref={ref}
        className="relative py-32 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#e2e8f0]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT SIDE */}
            <div className="space-y-8">
              <h2 className="text-5xl font-extrabold text-slate-900 leading-tight">
                Let’s Build Something
                <span className="block text-indigo-600">
                  Impactful Together
                </span>
              </h2>

              <p className="text-lg text-slate-600 max-w-md">
                Open to collaborations, freelance projects, and building scalable software systems.
              </p>

              <div className="flex gap-6 pt-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-14 w-14 items-center justify-center  placeholder:text-slate-500 text-slate-900 rounded-2xl bg-white border border-slate-200 shadow-md hover:-translate-y-1 transition-all"
                  >
                    {socialIcons[link.icon]}
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-10 border border-slate-200 shadow-lg space-y-6 placeholder:text-slate-500 text-slate-900"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full h-12 rounded-xl border border-slate-300 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full h-12 rounded-xl border border-slate-300 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-slate-500 text-slate-900"
                />

                <textarea
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full min-h-[120px] rounded-xl border border-slate-300 p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-slate-500 text-slate-900"
                />

                {error && (
                  <p className="text-red-500 text-sm">{error}</p>
                )}

                <button
                  type="submit" 
                  disabled={sending} 
                  className="w-full rounded-xl px-6 py-3 text-white font-semibold transition-all disabled:opacity-70 bg-gradient-to-r from-indigo-500 to-blue-600 shadow-[0_10px_25px_rgba(99,102,241,0.4)]"
                >
                  {sending
                    ? "Sending..."
                    : submitted
                    ? "Message Sent!"
                    : "Send Message"}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}