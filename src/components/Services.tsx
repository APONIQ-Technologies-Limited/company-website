import {
  Globe,
  Smartphone,
  BrainCircuit,
  Cloud,
  Palette,
  Layers,
} from "lucide-react";

const services = [
  {
    title: "Custom Web Applications",
    description:
      "Fast, SEO-friendly, and scalable web platforms built with Next.js, React, and modern cloud backends.",
    icon: Globe,
    accent: "text-[#0e8594] bg-[#0e8594]/10",
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform iOS and Android apps with native performance, smooth animations, and offline-first reliability.",
    icon: Smartphone,
    accent: "text-[#f5a623] bg-[#f5a623]/10",
  },
  {
    title: "AI & Smart Automation",
    description:
      "Custom LLM integrations, intelligent chatbots, predictive analytics, and automated business workflows.",
    icon: BrainCircuit,
    accent: "text-[#0b2c54] bg-[#0b2c54]/10",
  },
  {
    title: "Cloud & DevOps Engineering",
    description:
      "Resilient cloud architecture on AWS, GCP, and Azure with CI/CD pipelines, Docker, and Kubernetes.",
    icon: Cloud,
    accent: "text-[#0e8594] bg-[#0e8594]/10",
  },
  {
    title: "UI/UX Product Design",
    description:
      "Human-centered interfaces, interactive prototypes, and design systems that users genuinely enjoy.",
    icon: Palette,
    accent: "text-[#f5a623] bg-[#f5a623]/10",
  },
  {
    title: "Enterprise SaaS & APIs",
    description:
      "Multi-tenant SaaS architectures, secure REST/GraphQL APIs, and legacy system modernization.",
    icon: Layers,
    accent: "text-[#0b2c54] bg-[#0b2c54]/10",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#0e8594]">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0b2c54] tracking-tight">
            End-to-End Software Solutions
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            From initial concept to global scale, we craft reliable digital
            products tailored to your business goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e8594]/40 hover:shadow-xl hover:shadow-[#0b2c54]/5"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${service.accent} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#0b2c54]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
