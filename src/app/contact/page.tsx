"use client";
import { useState } from "react";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { contactInfo, branchAddress } from "@/data/content";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Get in Touch
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Ready to transform your sports infrastructure? Reach out to us for a free quote, site visit, or consultation.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-pad relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Left: Contact Info */}
            <AnimateOnScroll>
              <SectionHeader
                title="Let's build something"
                highlight="Great together"
                centered={false}
                className="mb-8"
              />
              
              <div className="space-y-8">
                {/* Head Office */}
                <div className="glass-card p-6 border border-white/8 hover:border-emerald-500/30 transition-colors">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-emerald-400 mb-4">Head Office (Patna)</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3 text-slate-300">
                      <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <p>{contactInfo.address.join(", ")}</p>
                    </div>
                  </div>
                </div>

                {/* Branch Office */}
                <div className="glass-card p-6 border border-white/8 hover:border-amber-500/30 transition-colors">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-amber-400 mb-4">Branch Office (Ranchi)</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3 text-slate-300">
                      <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <p>{branchAddress.address.join(", ")}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="glass-card p-6 border border-white/8">
                    <Phone className="w-6 h-6 text-emerald-400 mb-3" />
                    <p className="text-sm text-slate-400 mb-1">Call Us Anywhere</p>
                    <div className="space-y-1">
                      {contactInfo.phones.map(p => (
                        <a key={p} href={`tel:${p}`} className="block text-white font-medium hover:text-emerald-400 transition-colors">
                          +91 {p}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card p-6 border border-white/8">
                    <Mail className="w-6 h-6 text-emerald-400 mb-3" />
                    <p className="text-sm text-slate-400 mb-1">Email Us</p>
                    <a href={`mailto:${contactInfo.email}`} className="text-white font-medium hover:text-emerald-400 transition-colors break-words">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="glass-card p-6 border border-white/8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Working Hours</h4>
                    <p className="text-sm text-slate-400">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Right: Contact Form */}
            <AnimateOnScroll delay={0.2} className="relative">
              <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full" />
              <div className="glass-card p-8 sm:p-10 border border-emerald-500/20 relative">
                <h3 className="text-2xl font-bold text-white mb-6">Send an Enquiry</h3>
                
                {status === "success" ? (
                  <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4 text-emerald-400">
                      ✓
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Message Sent!</h4>
                    <p className="text-slate-400 text-sm">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                    <button 
                      onClick={() => setStatus("idle")}
                      className="mt-6 px-6 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm hover:bg-emerald-500/20 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-sm font-medium text-slate-400">Full Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-sm font-medium text-slate-400">Phone Number</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-medium text-slate-400">Email Address (Optional)</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="text-sm font-medium text-slate-400">Subject / Requirement</label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                        placeholder="e.g., Basketball Court Construction"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-sm font-medium text-slate-400">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all resize-none"
                        placeholder="Tell us about your project requirements..."
                      />
                    </div>

                    {status === "error" && (
                      <p className="text-red-400 text-sm">Something went wrong. Please try again or call us directly.</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold hover:from-emerald-400 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === "loading" ? "Sending..." : "Submit Enquiry"}
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </main>
  );
}
