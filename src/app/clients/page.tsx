import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { clients } from "@/data/content";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Aaffinity Sports Infra serves government bodies, schools, corporations, and residential societies across India.",
};

const SECTOR_COLORS: Record<string, string> = {
  Government: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Municipal: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  Education: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "Sports Authority": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Defence: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  Corporate: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  Residential: "text-teal-400 bg-teal-500/10 border-teal-500/20",
};

export default function ClientsPage() {
  const sectors = [...new Set(clients.map((c) => c.sector).filter(Boolean))];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Our Clients
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Trusted By <span className="gradient-text">Leading Organizations</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              From government authorities to corporate giants — our growing client family spans every sector.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Sector Stats */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="flex flex-wrap gap-3 justify-center">
            {sectors.map((sector) => (
              <span
                key={sector}
                className={`px-4 py-2 rounded-full border text-sm font-semibold ${
                  SECTOR_COLORS[sector!] || "text-slate-400 bg-white/5 border-white/10"
                }`}
              >
                {sector}
              </span>
            ))}
          </AnimateOnScroll>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="section-pad pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5" stagger>
            {clients.map((client) => (
              <div
                key={client.id}
                className="glass-card p-6 border border-white/8 hover:border-emerald-500/30 transition-all group text-center hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2 leading-tight group-hover:text-emerald-400 transition-colors">
                  {client.name}
                </h3>
                {client.sector && (
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      SECTOR_COLORS[client.sector] || "text-slate-400 bg-white/5 border-white/10"
                    }`}
                  >
                    {client.sector}
                  </span>
                )}
              </div>
            ))}
          </AnimateOnScroll>

          <AnimateOnScroll className="mt-10 text-center">
            <p className="text-slate-400">
              ...and{" "}
              <span className="text-emerald-400 font-semibold">300+ more clients</span>{" "}
              across Bihar, Jharkhand, and pan-India.
            </p>
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
}
