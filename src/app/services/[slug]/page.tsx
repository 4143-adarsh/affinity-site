import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import { services } from "@/data/content";

type Params = { slug: string };

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
          <div className="max-w-3xl">
            <div className="text-6xl mb-6">{service.icon}</div>
            <h1 className="text-5xl font-black text-white mb-4">{service.title}</h1>
            <p className="text-xl text-slate-400">{service.shortDescription}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-card p-8 border border-white/8">
                <h2 className="text-2xl font-bold text-white mb-4">Service Overview</h2>
                <p className="text-slate-400 leading-relaxed text-lg">{service.description}</p>
              </div>

              <div className="glass-card p-8 border border-white/8">
                <h2 className="text-2xl font-bold text-white mb-6">What&apos;s Included</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/8"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-300">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="glass-card p-6 border border-emerald-500/20 glow-primary">
                <h3 className="text-lg font-bold text-white mb-3">Get a Quote</h3>
                <p className="text-sm text-slate-400 mb-5">
                  Contact us for pricing, site visits, and project timelines.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-sm w-full mb-3"
                >
                  Send Enquiry
                </Link>
                <a
                  href="tel:9534300090"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 text-slate-300 text-sm w-full hover:border-emerald-500/50 hover:text-emerald-400 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  +91 9534300090
                </a>
              </div>

              {/* Other Services */}
              <div className="glass-card p-6 border border-white/8">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-emerald-400 mb-4">
                  Other Services
                </h3>
                <div className="space-y-3">
                  {otherServices.map((s) => (
                    <Link
                      key={s.id}
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <span className="text-2xl">{s.icon}</span>
                      <span className="text-sm text-slate-300 group-hover:text-emerald-400 transition-colors">
                        {s.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
