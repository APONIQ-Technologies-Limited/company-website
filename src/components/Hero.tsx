import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck, Cpu, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Subtle decorative background blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#0e8594]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-[#f5a623]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0e8594]/25 bg-[#0e8594]/5 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#0e8594] mb-6">
              <Sparkles className="w-4 h-4 text-[#f5a623]" />
              <span>Intelligent Software Engineering &amp; AI Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0b2c54] leading-[1.12]">
              We Build{" "}
              <span className="bg-gradient-to-r from-[#0e8594] to-[#0b2c54] bg-clip-text text-transparent">
                Smart Software
              </span>{" "}
              That Scales Your{" "}
              <span className="relative inline-block text-[#f5a623]">
                Future
                <svg
                  className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#f5a623]/40"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9.5C50 3 150 3 198 9.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              <strong className="text-[#0b2c54]">APONIQ Technologies Limited</strong>{" "}
              partners with ambitious startups and enterprises to design,
              engineer, and launch high-performing web platforms, mobile apps,
              and AI-driven digital products.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0b2c54] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#0b2c54]/20 transition-all hover:bg-[#0e8594] hover:shadow-xl hover:shadow-[#0e8594]/25 active:scale-95"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-[#0b2c54] transition-all hover:border-[#0e8594] hover:text-[#0e8594] hover:bg-slate-50"
              >
                View Our Work
              </a>
            </div>

            {/* Trust Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 border-t border-slate-200/80 pt-8 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0b2c54]">
                  50+
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Projects Delivered
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0e8594]">
                  99.9%
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  System Uptime
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#f5a623]">
                  24/7
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Dedicated Support
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Main Card */}
              <div className="relative rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xl shadow-[#0b2c54]/10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-[#f5a623]" />
                    <span className="h-3 w-3 rounded-full bg-[#0e8594]" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    ● Systems Operational
                  </span>
                </div>

                <div className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-4 animate-float">
                  <Image
                    src="/logo.jpg"
                    alt="APONIQ Technologies Limited"
                    fill
                    sizes="(min-width: 640px) 224px, 192px"
                    className="object-contain p-3"
                    priority
                  />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                    <div className="flex items-center gap-2 text-[#0b2c54] font-semibold text-sm">
                      <Cpu className="w-4 h-4 text-[#0e8594]" />
                      AI &amp; Automation
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Smart workflows
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                    <div className="flex items-center gap-2 text-[#0b2c54] font-semibold text-sm">
                      <ShieldCheck className="w-4 h-4 text-[#f5a623]" />
                      Enterprise Grade
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Secure &amp; scalable
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 items-center gap-3 rounded-2xl bg-[#0b2c54] px-4 py-3 text-white shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5a623]/20 text-[#f5a623]">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300">Delivery Speed</p>
                  <p className="text-sm font-bold">2x Faster Launch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
