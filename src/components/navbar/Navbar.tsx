"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/data/content";
import { NavItem } from "@/types";
import { slideDown } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown, Zap, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-[100] transition-all duration-500",
          scrolled
            ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/8 shadow-lg shadow-black/5 dark:shadow-black/20"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="relative flex items-center h-10 sm:h-14 w-32 sm:w-40">
              <Image
                src="/logo.png"
                alt="Aaffinity Sports Infra"
                fill
                className="object-contain object-left"
              />
            </Link>

            {/* Desktop Nav */}
            <nav ref={dropdownRef} className="hidden lg:flex items-center gap-1">
              {navItems.map((item) =>
                item.children ? (
                  <DropdownItem
                    key={item.label}
                    item={item}
                    isOpen={activeDropdown === item.label}
                    scrolled={scrolled}
                    onToggle={() =>
                      setActiveDropdown(activeDropdown === item.label ? null : item.label)
                    }
                  />
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn("px-4 py-2 text-sm font-medium hover:text-emerald-500 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 animated-underline", scrolled ? "text-slate-700 dark:text-slate-300" : "text-slate-200")}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className={cn("p-2 rounded-full transition-colors hover:text-emerald-500", scrolled ? "text-slate-600 dark:text-slate-300" : "text-slate-300")}
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              )}
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-400 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/25 btn-shimmer"
              >
                Get Quote
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={cn("lg:hidden p-2 rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-white/10", scrolled ? "text-slate-800 dark:text-slate-300 hover:text-emerald-500" : "text-white")}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu onClose={() => setMobileOpen(false)} mounted={mounted} theme={theme} setTheme={setTheme} />
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Desktop Dropdown Item ── */
function DropdownItem({
  item,
  isOpen,
  scrolled,
  onToggle,
}: {
  item: NavItem;
  isOpen: boolean;
  scrolled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={cn(
          "flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
          isOpen ? "text-emerald-500 bg-slate-100 dark:bg-white/5" : cn("hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-white/5", scrolled ? "text-slate-700 dark:text-slate-300" : "text-slate-200")
        )}
      >
        {item.label}
        <ChevronDown
          className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={slideDown}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-950 shadow-2xl shadow-black/10 dark:shadow-black/50 py-2 border border-slate-200 dark:border-white/10 overflow-hidden z-[100] rounded-xl"
          >
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                onClick={onToggle}
              >
                <span className="w-1 h-1 rounded-full bg-emerald-500 opacity-60" />
                {child.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Mobile Menu ── */
function MobileMenu({ onClose, mounted, theme, setTheme }: { onClose: () => void, mounted: boolean, theme: string | undefined, setTheme: (theme: string) => void }) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] lg:hidden"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-white/10 overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-white/10">
          <span className="font-bold text-slate-900 dark:text-white font-heading">Menu</span>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  onClick={() => setOpenSection(openSection === item.label ? null : item.label)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform",
                      openSection === item.label && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {openSection === item.label && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pb-2 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onClose}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors"
                          >
                            <span className="w-1 h-1 rounded-full bg-emerald-500" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="p-6 border-t border-slate-200 dark:border-white/10 flex items-center">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex-1 flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-sm"
          >
            Get a Free Quote
          </Link>
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="ml-4 p-3 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
