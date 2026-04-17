"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { clients } from "@/data/content";
import { staggerContainer, fadeUp } from "@/lib/animations";

const SECTOR_COLORS: Record<string, string> = {
  Government: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Municipal: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  Education: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "Sports Authority": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Defence: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  Corporate: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  Residential: "text-teal-400 bg-teal-500/10 border-teal-500/20",
};

export default function ClientsSlider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-pad relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Our Clients"
            title="Trusted by Leading"
            highlight="Organizations"
            subtitle="From government bodies to schools and corporations — Aaffinity serves a diverse and growing clientele."
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {clients.map((client) => (
            <motion.div
              key={client.id}
              variants={fadeUp}
              className="glass-card p-5 border border-white/8 hover:border-emerald-500/30 transition-all group text-center hover:-translate-y-1"
            >
              {/* Initials Avatar */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center text-lg font-bold text-emerald-400 mx-auto mb-3 border border-emerald-500/20">
                {client.name.charAt(0)}
              </div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-2">
                {client.name}
              </h4>
              {client.sector && (
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    SECTOR_COLORS[client.sector] || "text-slate-400 bg-white/5 border-white/10"
                  }`}
                >
                  {client.sector}
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <p className="text-center text-sm text-slate-600 dark:text-slate-500 mt-10">
          ...and many more across Bihar, Jharkhand, and pan-India.
        </p>
      </div>
    </section>
  );
}
