import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "View Aaffinity Sports Infra's completed projects — basketball courts, football grounds, children's play areas, outdoor gyms, and more across Bihar and Jharkhand.",
};

const PROJECT_TYPE_COLORS: Record<string, string> = {
  "Basketball Court": "text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/20",
  "Children's Play Area": "text-pink-600 dark:text-pink-400 bg-pink-500/10 border-pink-500/20",
  "Multi-Sport Court": "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  "Outdoor Gym": "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
  "Football Court": "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20",
  "Badminton Court": "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20",
  "Residential Project": "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  "School Project": "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
};

export default function ProjectsPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Our Portfolio
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6">
              Completed <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A showcase of sports infrastructure excellence delivered across Bihar, Jharkhand, and beyond.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="grid grid-cols-2 lg:grid-cols-4 gap-4" stagger>
            {[
              { value: "500+", label: "Projects Delivered" },
              { value: "8+", label: "Project Types" },
              { value: "18+", label: "States" },
              { value: "2015", label: "Year Founded" },
            ].map((s) => (
              <div key={s.label} className="glass-card p-6 border border-slate-300 dark:border-white/8 text-center">
                <div className="text-3xl font-black gradient-text mb-1">{s.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{s.label}</div>
              </div>
            ))}
          </AnimateOnScroll>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-pad pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" stagger>
            {projects.map((project) => (
              <div
                key={project.id}
                className="glass-card border border-slate-200 dark:border-white/8 hover:border-emerald-500/30 transition-all duration-300 group hover:-translate-y-1 overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative h-60 w-full overflow-hidden border-b border-slate-200 dark:border-white/8">
                  <Image
                    src={project.image || "/pdf-images/img_p2_x164.png"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                        PROJECT_TYPE_COLORS[project.type] ||
                        "text-slate-600 dark:text-slate-400 bg-slate-200 dark:bg-white/5 border-slate-300 dark:border-white/10"
                      }`}
                    >
                      {project.type}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {project.year}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    {project.location}
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-auto border-t border-slate-200 dark:border-white/10 pt-4">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
}
