const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We understand your business goals, target users, and technical requirements to craft a clear roadmap.",
  },
  {
    number: "02",
    title: "UI/UX & Architecture",
    description:
      "Interactive prototypes and scalable system architecture designed for speed and usability.",
  },
  {
    number: "03",
    title: "Agile Engineering",
    description:
      "Clean, tested code delivered in transparent weekly sprints with continuous feedback.",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "Smooth cloud deployment, performance monitoring, and ongoing support as your user base grows.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28 bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#0e8594]">
            How We Work
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0b2c54] tracking-tight">
            From Idea to Launch in 4 Steps
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl bg-white border border-slate-200/80 p-7 shadow-xs transition-all hover:shadow-md"
            >
              <span className="text-4xl font-extrabold text-[#f5a623]/30">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#0b2c54]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
