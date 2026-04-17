import Link from "next/link";
import Image from "next/image";
import { Zap, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from "react-icons/fa";
import { contactInfo, navItems } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = navItems.filter((n) => !n.children).slice(0, 6);
  const serviceLinks = navItems.find((n) => n.label === "Services")?.children || [];
  const productLinks = navItems.find((n) => n.label === "Products")?.children?.slice(0, 5) || [];

  return (
    <footer className="relative bg-[#040911] border-t border-white/8">
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="relative w-12 h-12 overflow-hidden flex items-center justify-center bg-white rounded-lg p-1 shadow-lg shadow-emerald-500/20">
                <Image
                  src="/logo.png"
                  alt="Aaffinity Sports Infra"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="block text-lg font-bold text-white font-heading">Aaffinity</span>
                <span className="block text-xs font-medium text-emerald-400 tracking-widest uppercase">
                  Sports Infra
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              India&apos;s most trusted sports infrastructure company — ISO 9001:2015 certified,
              serving Bihar, Jharkhand and pan-India.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: FaFacebook, href: "#" },
                { icon: FaInstagram, href: "#" },
                { icon: FaTwitter, href: "#" },
                { icon: FaYoutube, href: "#" },
                { icon: FaLinkedin, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-emerald-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500 opacity-60" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-emerald-400 mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500 opacity-60" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-emerald-400 mb-4">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-300 mb-1">Head Office — Patna</p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {contactInfo.address.join(", ")}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-300 mb-1">Branch — Ranchi</p>
                  <p className="text-sm text-slate-400">
                    D/75, Road No.-1, Ashok Nagar, Ranchi, Jharkhand - 834002
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  {contactInfo.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p}`}
                      className="block text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      +91 {p}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            <p className="mb-1">© {year} Aaffinity Sports Infra. All rights reserved. ISO 9001:2015 Certified.</p>
            <p>
              Developed by{" "}
              <a href="#" className="font-semibold text-emerald-500 hover:text-emerald-400 transition-colors">
                Nighwan Technology
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/certifications" className="text-xs text-slate-500 hover:text-emerald-400 transition-colors">
              Certifications
            </Link>
            <Link href="/contact" className="text-xs text-slate-500 hover:text-emerald-400 transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
