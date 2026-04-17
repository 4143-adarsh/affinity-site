"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/content";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function ServicesOverview() {
  const [activeService, setActiveService] = useState(services[0].id);
  const activeData = services.find((s) => s.id === activeService) || services[0];

  return (
    <section className="section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive Sports"
            highlight="Infrastructure Solutions"
            subtitle="We provide end-to-end services from initial design to final construction and lifelong maintenance."
          />
        </AnimateOnScroll>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Services List (Left) */}
          <AnimateOnScroll className="lg:col-span-4 space-y-2">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`w-full text-left px-6 py-4 rounded-2xl transition-all border ${
                  activeService === service.id
                    ? "bg-slate-200 border-emerald-500 shadow-md dark:bg-emerald-500/10 dark:border-emerald-500/50"
                    : "bg-transparent border-transparent hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{service.icon}</div>
                  <span
                    className={`font-semibold ${
                      activeService === service.id ? "text-emerald-700 dark:text-emerald-400" : ""
                    }`}
                  >
                    {service.title}
                  </span>
                </div>
              </button>
            ))}
          </AnimateOnScroll>

          {/* Service Details (Right) */}
          <AnimateOnScroll className="lg:col-span-8" delay={0.2}>
            <div className="glass-card border border-slate-200 dark:border-white/10 p-8 sm:p-10 relative overflow-hidden group">
              {/* Background styling */}
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

              <div className="relative">
                {/* Embedded Image */}
                {activeData.image && (
                  <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-8 border border-white/10">
                    <Image
                      src={activeData.image}
                      alt={activeData.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 rounded-full text-xs font-semibold text-emerald-400 uppercase tracking-widest backdrop-blur-md">
                        {activeData.title}
                      </span>
                    </div>
                  </div>
                )}

                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  {activeData.shortDescription}
                </h3>
                 <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                  {activeData.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                  {activeData.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-slate-700 dark:text-slate-300 font-medium text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/services/${activeData.slug}`}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm hover:scale-105 transition-transform"
                >
                  Explore Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
