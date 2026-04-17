"use client";
import { useState } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { X } from "lucide-react";

const CATEGORIES = [
  "All",
  "Basketball Courts",
  "Football Courts",
  "Play Areas",
  "Outdoor Gym",
  "Flooring"
];

// Reusing generic images for the gallery
const GALLERY_ITEMS = [
  { id: 1, category: "Basketball Courts", image: "/pdf-images/img_p2_x174.png", title: "Outdoor Basketball Court, Patna" },
  { id: 2, category: "Football Courts", image: "/pdf-images/img_p6_x365.png", title: "Artificial Grass Football Ground" },
  { id: 3, category: "Play Areas", image: "/pdf-images/img_p7_5.png", title: "EPDM Children's Play Area, Ranchi" },
  { id: 4, category: "Outdoor Gym", image: "/pdf-images/img_p3_x233.png", title: "12-Station Outdoor Fitness Park" },
  { id: 5, category: "Flooring", image: "/pdf-images/img_p4_x264.png", title: "8-Layer Acrylic System" },
  { id: 6, category: "Football Courts", image: "/pdf-images/img_p6_x326.png", title: "Football Goal Posts" },
  { id: 7, category: "Basketball Courts", image: "/pdf-images/img_p8_x493.png", title: "Indoor Wooden Basketball Court" },
  { id: 8, category: "Outdoor Gym", image: "/pdf-images/img_p4_x245.png", title: "Community Fitness Setup" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              Visual Portfolio
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6">
              Project <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A visual journey through our completed sports infrastructure projects.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                    : "glass-card border border-slate-300 dark:border-white/8 text-slate-600 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-pad pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => setLightbox(item)}
                className="relative rounded-xl overflow-hidden aspect-square border border-slate-200 dark:border-white/10 group cursor-pointer"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <h3 className="text-white font-bold text-sm drop-shadow-md">{item.title}</h3>
                  <p className="text-emerald-400 text-xs font-semibold">{item.category}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button 
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-5xl w-full aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.image}
              alt={lightbox.title}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-2xl font-bold text-white mb-1">{lightbox.title}</h3>
              <p className="text-emerald-400 font-semibold">{lightbox.category}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
