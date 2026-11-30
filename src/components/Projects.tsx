"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Category = "All" | "Web" | "AI" | "Mobile";

interface Project {
  title: string;
  category: Exclude<Category, "All">;
  description: string;
  tags: string[];
  gradient: string;
  image?: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "ব্যবসা ঘর (Byabsha Ghor)",
    category: "Web",
    description:
      "POS, Khata, Inventory & Online Store — all-in-one business management platform tailored for local merchants and SMEs.",
    tags: ["POS", "Khata", "Inventory", "Online Store"],
    gradient: "from-[#0b2c54] to-[#0e8594]",
    image: "/projects/byabsha-ghor.jpg",
    link: "https://shihab17.github.io/byabshaghor-marketing/feature-scope-guide.html",
  },
  {
    title: "ABC Bank Website",
    category: "Web",
    description:
      "Secure, responsive corporate banking portal with online service requests, branch locator, and loan calculators.",
    tags: ["Next.js", "Tailwind CSS", "REST API"],
    gradient: "from-[#0b2c54] to-[#1e40af]",
    image: "/projects/abc-bank.jpg",
    link: "https://bank-website-demo.vercel.app/",
  },
  {
    title: "Tuition Media",
    category: "Mobile" as const,
    description:
      "Smart tutor-student matching platform with profile verification, scheduling, and instant notifications.",
    tags: ["React Native", "Node.js", "MongoDB"],
    gradient: "from-[#0e8594] to-[#14b8a6]",
  },
  {
    title: "Travel Agency",
    category: "Web" as const,
    description:
      "Interactive tour & flight booking platform featuring custom packages, itinerary builder, and online payments.",
    tags: ["Next.js", "TypeScript", "Stripe"],
    gradient: "from-[#d97706] to-[#f5a623]",
  },
  {
    title: "KIDO DHAKA IE",
    category: "Web",
    description:
      "Video sharing & learning portal with seamless video uploads, viewing, and mobile app access.",
    tags: ["Next.js", "Tailwind CSS", "Video App"],
    gradient: "from-[#0e8594] to-[#0b2c54]",
    image: "/projects/kido-dhaka-ie.jpg",
    link: "https://app.kidodhakaie.xyz/",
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
          {filtered.map((project) => {
            const CardWrapper = project.link ? "a" : "div";
            const linkProps = project.link
              ? {
                  href: project.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <CardWrapper
                key={project.title}
                {...linkProps}
                className="group block rounded-3xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0b2c54]/10"
              >
                {project.image ? (
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 768px) 608px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 flex flex-col justify-between text-white">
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
                  </div>
                ) : (
                  <div
                    className={`h-52 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between text-white`}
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
                )}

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
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
