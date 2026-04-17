"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { companyInfo } from "@/data/content";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function AboutPreview() {
  return (
    <section className="section-pad relative overflow-hidden" id="about">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Content */}
          <AnimateOnScroll className="relative z-10">
            <SectionHeader
              eyebrow="Who We Are"
              title="Transforming Spaces into"
              highlight="Professional Arenas"
              centered={false}
              className="mb-8"
            />
            
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-6">
              {companyInfo.description}
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "ISO 9001:2015 Certified Manufacturing",
                "Expert Installation Across 18+ States",
                "High-Quality Materials & Craftsmanship",
                "End-to-End Turnkey Solutions"
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{point}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold hover:text-emerald-500 transition-colors group"
            >
              Learn more about our journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimateOnScroll>

          {/* Right Visual */}
          <AnimateOnScroll delay={0.2} className="relative">
            <div className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 dark:border-white/5 shadow-2xl glass-card">
              <Image
                src="/pdf-images/img_p4_x262.png"
                alt="Sports Infrastructure Construction"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 glass-card border border-white/20 p-6 glow-primary backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">🏅</div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white font-bold text-lg leading-tight">ISO 9001:2015</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">Certified Quality Management</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Offset Pattern */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-2 border-emerald-500/20 rounded-[2rem] rounded-tl-none hidden sm:block" />
          </AnimateOnScroll>
          
        </div>
      </div>
    </section>
  );
}
