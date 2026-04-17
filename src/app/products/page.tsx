import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { productCategories } from "@/data/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Aaffinity Sports Infra's full range: basketball poles, outdoor gym equipment, EPDM/acrylic/wooden flooring, goal posts, and children's play equipment.",
};

export default function ProductsPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Product Range
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6">
              Our <span className="gradient-text">Products</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              World-class quality sports equipment and infrastructure products for every need.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Categories */}
      <section className="section-pad pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" stagger>
            {productCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products/${cat.slug}`}
                className="glass-card overflow-hidden border border-slate-200 dark:border-white/8 hover:border-emerald-500/50 transition-all duration-300 group hover:-translate-y-2 block rounded-2xl"
              >
                {/* Image Header */}
                <div className="relative w-full h-56 border-b border-slate-200 dark:border-white/10 overflow-hidden">
                  <Image
                    src={cat.image || "/pdf-images/img_p2_x164.png"}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent pointer-events-none opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-slate-900/40 backdrop-blur-md flex items-center justify-center text-2xl border border-emerald-500/30">
                        {cat.icon}
                      </div>
                      <h2 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {cat.name}
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 rounded-full px-3 py-1 shrink-0">
                      {cat.count}+ items
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                    {cat.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 border-t border-slate-200 dark:border-white/10 pt-4">
                    Browse Category
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </AnimateOnScroll>
        </div>
      </section>

      {/* ISO Badge */}
      <section className="py-16 bg-slate-100 dark:bg-slate-950/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimateOnScroll>
            <div className="glass-card border border-emerald-500/20 p-8 inline-flex flex-col items-center gap-4 bg-white/50 dark:bg-transparent">
              <div className="text-5xl">🏅</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">ISO 9001:2015 Certified</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                All Aaffinity products meet stringent quality management standards certified by ISO 9001:2015,
                ensuring consistent quality, safety, and performance.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
}
