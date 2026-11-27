"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Category = "All" | "Web" | "AI" | "Mobile";

const projects = [
  {
    title: "FinPulse Analytics SaaS",
    category: "Web" as const,
    description:
      "Real-time financial dashboard and automated reporting platform for enterprise teams.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    gradient: "from-[#0b2c54] to-[#0e8594]",
  },
  {
    title: "AponIQ Support Copilot",
    category: "AI" as const,
    description:
      "AI-powered customer support assistant reducing ticket resolution time by 65%.",
    tags: ["Python", "LLMs", "RAG"],
    gradient: "from-[#0e8594] to-[#14b8a6]",
  },
  {
    title: "MediCare Connect App",
    category: "Mobile" as const,
    description:
      "Cross-platform telemedicine & appointment booking app with encrypted video calls.",
    tags: ["React Native", "Node.js", "WebRTC"],
    gradient: "from-[#0b2c54] to-[#1e40af]",
  },
  {
    title: "ShopFlow E-Commerce Engine",
    category: "Web" as const,
    description:
      "High-conversion headless storefront with instant search and multi-currency checkout.",
    tags: ["Next.js", "Tailwind", "Stripe"],
    gradient: "from-[#d97706] to-[#f5a623]",
  },
];

const categories: Category[] = ["All", "Web", "AI", "Mobile"];

export default function Projects() {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#0e8594]">
              Our Portfolio
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0b2c54] tracking-tight">
              Featured Projects
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex flex-wrap gap-2 rounded-full bg-slate-100 p-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  active === cat
                    ? "bg-[#0b2c54] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0b2c54]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="group rounded-3xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0b2c54]/10"
            >
              <div
                className={`h-44 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between text-white`}
              >
                <span className="self-start rounded-full bg-white/20 backdrop-blur-xs px-3 py-1 text-xs font-semibold">
                  {project.category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0b2c54]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
