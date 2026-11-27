import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Clean, maintainable, and future-proof codebase",
  "Transparent agile sprints with weekly demos",
  "Security-first architecture & data protection",
  "Dedicated post-launch support and scaling",
];

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Tailwind CSS",
  "PostgreSQL",
  "AWS",
  "Docker",
  "OpenAI / LLMs",
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#0e8594]">
              About APONIQ Technologies
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0b2c54] tracking-tight leading-tight">
              Engineering Excellence Meets{" "}
              <span className="text-[#f5a623]">Human-Centric</span> Design
            </h2>
            <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed">
              At <strong className="text-[#0b2c54]">APONIQ Technologies Limited</strong>,
              we believe great software should feel effortless. Our team of
              engineers, designers, and AI specialists works closely with you to
              turn complex business challenges into intuitive, high-impact
              digital products.
            </p>

            <ul className="mt-7 space-y-3.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0e8594] shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Tech Stack & Values */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#0b2c54] p-8 sm:p-10 text-white shadow-2xl shadow-[#0b2c54]/15">
              <h3 className="text-xl sm:text-2xl font-bold">
                Modern Technology Stack
              </h3>
              <p className="mt-2 text-slate-300 text-sm sm:text-base">
                We use battle-tested, modern frameworks to ensure speed,
                security, and long-term scalability.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-[#0e8594] hover:border-[#0e8594]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-extrabold text-[#f5a623]">100%</p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Client Satisfaction Focus
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-[#0e8594]">4.9/5</p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Average Client Rating
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
