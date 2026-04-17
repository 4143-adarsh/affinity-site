import type { Metadata } from "next";
import { CheckCircle2, Target, Eye } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { companyInfo, whyChooseUs } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aaffinity Sports Infra — fastest growing sports infrastructure company in Bihar and Jharkhand. ISO 9001:2015 certified, serving pan-India since 2015.",
};

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Our Story
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              About <span className="gradient-text">Aaffinity Sports Infra</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Passionate about sports. Committed to quality. Building champions&apos; arenas.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Company Overview */}
      <section id="overview" className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll>
              <SectionHeader
                eyebrow="Company Overview"
                title="India's Most Trusted"
                highlight="Sports Infra Company"
                centered={false}
              />
              <p className="mt-6 text-slate-400 leading-relaxed">
                {companyInfo.description}
              </p>
              <p className="mt-4 text-slate-400 leading-relaxed">
                We are the fastest growing sports infrastructure company in Bihar and Jharkhand.
                Passionate about sports, we have provided unique, innovative solutions to meet the
                dynamic needs of our clients — covering complete indoor and outdoor sports
                infrastructure needs.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "Established", value: companyInfo.established },
                  { label: "Certification", value: companyInfo.iso },
                  { label: "Regions", value: "Bihar, Jharkhand & Pan-India" },
                  { label: "Specialization", value: "Sports Infra & Equipment" },
                ].map((item) => (
                  <div key={item.label} className="glass-card p-4 border border-white/8">
                    <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <div className="glass-card border border-emerald-500/20 p-8 glow-primary">
                <div className="text-6xl mb-6">🏆</div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Success Beyond Numbers
                </h3>
                <p className="text-slate-400 leading-relaxed italic text-lg">
                  &ldquo;Aaffinity Sports believes that success is measured not only in numbers
                  but also achieving Total Customer Satisfaction. We value the growth of our
                  clients and employees.&rdquo;
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="section-pad bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Our Purpose"
              title="Mission &"
              highlight="Vision"
            />
          </AnimateOnScroll>

          <AnimateOnScroll className="mt-14 grid md:grid-cols-2 gap-8" stagger>
            {/* Mission */}
            <div className="glass-card p-8 border border-white/8 hover:border-emerald-500/30 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 flex items-center justify-center mb-6 group-hover:bg-emerald-500/25 transition-colors">
                <Target className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-slate-400 leading-relaxed">
                To strive hard to enhance and ease our client&apos;s business by providing them with
                extraordinary, creative quality sports infrastructure solutions. We acknowledge the
                importance of good sports and leisure infrastructure development in India today.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Deliver innovative, high-quality products",
                  "Achieve Total Customer Satisfaction",
                  "Foster growth of clients and employees",
                  "Set new benchmarks in sports infrastructure",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="glass-card p-8 border border-white/8 hover:border-amber-500/30 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 flex items-center justify-center mb-6 group-hover:bg-amber-500/25 transition-colors">
                <Eye className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-slate-400 leading-relaxed">
                To be the most trusted and innovative sports infrastructure company across India —
                bringing together the opportunities, creativeness, and persistence to transform
                our client&apos;s project economics. Our vision is supported by the relentless drive
                of every individual at our company, unified by a single purpose.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Pan-India sports infrastructure leadership",
                  "World-class product quality standards",
                  "Sustainable and innovative solutions",
                  "Unified team committed to excellence",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Our Strengths"
              title="Why Choose"
              highlight="Aaffinity?"
              subtitle="We combine ISO-certified quality, industry experience, and customer-first approach to deliver exceptional results."
            />
          </AnimateOnScroll>

          <AnimateOnScroll className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger>
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="glass-card p-7 border border-white/8 hover:border-emerald-500/25 transition-all group hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
}
