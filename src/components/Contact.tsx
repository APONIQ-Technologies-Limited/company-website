"use client";

import { useState, FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? ""
    );
    data.append("subject", "New Inquiry — APONIQ Technologies Website");
    data.append("from_name", "APONIQ Website Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0b2c54] text-white overflow-hidden shadow-2xl shadow-[#0b2c54]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5 p-8 sm:p-12 bg-gradient-to-br from-[#0b2c54] to-[#0e8594]/90 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#f5a623]">
                  Get In Touch
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Let&apos;s Build Something Great Together
                </h2>
                <p className="mt-4 text-slate-200 text-sm sm:text-base leading-relaxed">
                  Have a project in mind or need a dedicated software team?
                  Reach out and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <div className="mt-10 space-y-5 text-sm">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Mail className="w-5 h-5 text-[#f5a623]" />
                  </div>
                  <span>aponiq.official@gmail.com</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Phone className="w-5 h-5 text-[#f5a623]" />
                  </div>
                  <span>+880 1533-908624</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <MapPin className="w-5 h-5 text-[#f5a623]" />
                  </div>
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 p-8 sm:p-12 bg-white text-[#0b192c]">
              {status === "sent" ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0b2c54]">
                    Message Received!
                  </h3>
                  <p className="mt-2 text-slate-600 max-w-sm">
                    Thank you for contacting APONIQ Technologies. Our team will
                    reach out to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full bg-[#0b2c54] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0e8594] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0e8594] focus:ring-2 focus:ring-[#0e8594]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0e8594] focus:ring-2 focus:ring-[#0e8594]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white outline-none transition-colors focus:border-[#0e8594] focus:ring-2 focus:ring-[#0e8594]/15"
                    >
                      <option>Custom Web Application</option>
                      <option>Mobile App Development</option>
                      <option>AI &amp; Smart Automation</option>
                      <option>UI/UX Product Design</option>
                      <option>Cloud &amp; DevOps</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your idea, timeline, and goals..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0e8594] focus:ring-2 focus:ring-[#0e8594]/15 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0b2c54] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0b2c54]/20 transition-all hover:bg-[#0e8594] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                    <Send className="w-4 h-4" />
                  </button>

                  {status === "error" && (
                    <p className="text-sm text-red-600">
                      Something went wrong. Please try again or email us
                      directly at aponiq.official@gmail.com
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
