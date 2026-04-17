"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { companyInfo, stats } from "@/data/content";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1519861531473-9200262188bf"
          alt="Premium Sports Infrastructure"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="absolute inset-0 grid-bg opacity-30 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <AnimateOnScroll>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-emerald-400 uppercase">
                {companyInfo.iso} Certified Company
              </span>
            </div>

            {/* Typography */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
              Building Champions&apos; <br className="hidden sm:block" />
              Arenas <span className="gradient-text">Nationwide.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              {companyInfo.shortDescription}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-base hover:from-emerald-400 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/25 btn-shimmer group w-full sm:w-auto justify-center"
              >
                Explore Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass-card border border-white/10 text-white font-semibold text-base hover:bg-white/5 transition-all w-full sm:w-auto justify-center group"
              >
                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current" />
                </div>
                View Projects
              </Link>
            </div>
          </AnimateOnScroll>

          {/* Stats Footer */}
          <AnimateOnScroll delay={0.2} className="mt-20 pt-10 border-t border-white/10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-black text-white">{stat.value}</span>
                    <span className="text-emerald-400 font-bold">{stat.suffix}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
