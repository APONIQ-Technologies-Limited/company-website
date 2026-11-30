import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <Image
              src="/logo.jpg"
              alt="APONIQ Technologies Logo"
              fill
              sizes="40px"
              className="object-contain p-0.5"
            />
          </div>
          <div>
            <p className="text-base font-extrabold text-[#0b2c54]">
              APON<span className="text-[#f5a623]">IQ</span> TECHNOLOGIES LIMITED
            </p>
            <p className="text-xs text-slate-500">
              Intelligent Software &amp; Digital Solutions
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <a href="#services" className="hover:text-[#0b2c54] transition-colors">
            Services
          </a>
          <a href="#about" className="hover:text-[#0b2c54] transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-[#0b2c54] transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-[#0b2c54] transition-colors">
            Contact
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © 2026 APONIQ Technologies Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
