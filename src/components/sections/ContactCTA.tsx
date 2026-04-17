"use client";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { fadeLeft, fadeRight } from "@/lib/animations";

export default function ContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* BG gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/60 via-slate-950 to-teal-950/40" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-emerald-500/8 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card border border-emerald-500/20 p-10 sm:p-16 text-center max-w-4xl mx-auto glow-primary">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Get Started Today
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Ready to Build Your{" "}
              <span className="gradient-text">Dream Sports Facility?</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Contact Aaffinity Sports Infra for a free consultation and quote. We serve Bihar,
              Jharkhand, and across India.
            </p>
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-base hover:from-emerald-400 hover:to-teal-500 transition-all shadow-2xl shadow-emerald-500/30 btn-shimmer group w-full sm:w-auto justify-center"
            >
              Send Enquiry
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:9534300090"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full border border-white/15 text-white font-semibold text-base hover:border-emerald-500/50 hover:bg-white/5 transition-all w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5 text-emerald-400" />
              +91 9534300090
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
