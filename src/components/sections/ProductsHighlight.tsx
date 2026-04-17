"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { productCategories } from "@/data/content";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function ProductsHighlight() {
  return (
    <section className="section-pad bg-slate-100 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <AnimateOnScroll className="flex-1">
            <SectionHeader
              eyebrow="Our Products"
              title="World-Class Sports"
              highlight="Equipment"
              centered={false}
              subtitle="From premium basketball poles to EPDM flooring — we manufacture and supply top-grade infrastructure."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-white/15 text-slate-800 dark:text-white font-semibold text-sm hover:border-emerald-500/50 hover:bg-slate-200 dark:hover:bg-white/5 transition-all group"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger>
          {productCategories.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/products/${cat.slug}`}
              className="group block overflow-hidden rounded-2xl border border-slate-200 dark:border-white/8 glass-card hover:border-emerald-500/30 transition-all hover:-translate-y-1"
            >
              <div className="relative h-56 w-full bg-slate-200 dark:bg-slate-900 overflow-hidden">
                <Image
                  src={cat.image || "/pdf-images/img_p2_x164.png"}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 backdrop-blur-md flex items-center justify-center text-xl border border-emerald-500/30">
                      {cat.icon}
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Explore {cat.count}+ Items
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
