import type { Metadata } from "next";
import { Award, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { certifications } from "@/data/content";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Aaffinity Sports Infra is ISO 9001:2015 certified — committed to consistent quality management and customer satisfaction.",
};

export default function CertificationsPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Accreditations
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Our <span className="gradient-text">Certifications</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Our quality commitments, validated by internationally recognized standards bodies.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-pad">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll stagger>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="glass-card border border-emerald-500/20 p-10 glow-primary mb-8"
              >
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  {/* Badge Visual */}
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border-2 border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                      <Award className="w-16 h-16 text-emerald-400" />
                    </div>
                    <div className="text-xl font-black gradient-text">{cert.name}</div>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-2">
                    <div className="mb-4">
                      <span className="text-xs font-semibold tracking-widest uppercase text-emerald-400">
                        Certification
                      </span>
                      <h2 className="text-3xl font-black text-white mt-1">{cert.name}</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-5">
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Issuing Body</p>
                        <p className="text-sm font-semibold text-slate-200">{cert.issuer}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Year Certified</p>
                        <p className="text-sm font-semibold text-slate-200">{cert.year}</p>
                      </div>
                    </div>
                    <p className="text-slate-400 leading-relaxed mb-5">{cert.description}</p>

                    <div className="space-y-2">
                      {[
                        "Consistent quality management processes",
                        "Continuous improvement focus",
                        "Customer satisfaction commitment",
                        "International standards compliance",
                      ].map((point) => (
                        <div key={point} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </AnimateOnScroll>

          {/* Product Certifications Note */}
          <AnimateOnScroll className="mt-8">
            <div className="glass-card border border-white/8 p-8 text-center">
              <h3 className="text-xl font-bold text-white mb-3">Product Certifications</h3>
              <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
                All Aaffinity products carry valid product certifications and meet Bureau of Indian Standards (BIS)
                and international quality benchmarks for sports infrastructure and equipment.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
}
