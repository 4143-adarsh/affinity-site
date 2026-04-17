import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import { products, productCategories } from "@/data/content";

type Params = { slug: string };

export async function generateStaticParams() {
  return productCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = productCategories.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const category = productCategories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryProducts = products.filter((p) => p.categorySlug === slug);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        {/* Category Image Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src={category.image || "/pdf-images/img_p2_x164.png"}
            alt={category.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur-sm" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-8 bg-white/50 dark:bg-transparent px-3 py-1.5 rounded-full"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
          <div className="max-w-3xl">
            <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-5xl mb-6 shadow-xl backdrop-blur-md">
              {category.icon}
            </div>
            <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-6 drop-shadow-sm">{category.name}</h1>
            <p className="text-xl text-slate-700 dark:text-slate-300 font-medium">{category.description}</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryProducts.map((product) => (
              <div
                key={product.id}
                className="glass-card border border-slate-200 dark:border-white/8 hover:border-emerald-500/30 transition-all duration-300 group hover:-translate-y-1 overflow-hidden flex flex-col bg-white dark:bg-transparent"
              >
                {/* Image Area */}
                <div className="relative w-full h-56 border-b border-slate-200 dark:border-white/8 overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <Image
                    src={product.image || category.image || "/pdf-images/img_p2_x164.png"}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {product.features.slice(0, 3).map((f) => (
                      <div key={f} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 text-sm font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all w-full"
                  >
                    <Phone className="w-4 h-4" />
                    Enquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {categoryProducts.length === 0 && (
            <div className="text-center py-24 glass-card border border-slate-200 dark:border-white/8">
              <span className="text-6xl mb-4 block">🛠️</span>
              <p className="text-lg font-bold text-slate-800 dark:text-white mb-2">Products in this category are coming soon.</p>
              <p className="text-slate-500 dark:text-slate-400">Please check back later or contact us directly.</p>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-16 bg-slate-100 dark:bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">Browse Other Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {productCategories
              .filter((c) => c.slug !== slug)
              .map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products/${cat.slug}`}
                  className="glass-card p-6 border border-slate-200 dark:border-white/8 hover:border-emerald-500/30 transition-all text-center group bg-white dark:bg-transparent"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors font-semibold leading-tight">
                    {cat.name}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
