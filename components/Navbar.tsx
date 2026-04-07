"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(10, 10, 10, 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(51,255,51,0.1)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold transition-all group-hover:scale-105"
            style={{
              background: "#111",
              border: "1px solid rgba(51,255,51,0.4)",
              color: "#33FF33",
              boxShadow: "0 0 10px rgba(51,255,51,0.2)",
            }}
          >
            &gt;_
          </div>
          <span className="font-bold text-white text-sm tracking-wide">
            AI Terminal
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6">
          {[
            { href: "#features", label: "Features" },
            { href: "#mascot", label: "Termy" },
            { href: "#how-it-works", label: "Como funciona" },
            { href: "#themes", label: "Temas" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-gray-400 hover:text-white transition-colors font-mono"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm font-semibold transition-all"
          style={{
            background: "rgba(51,255,51,0.1)",
            border: "1px solid rgba(51,255,51,0.3)",
            color: "#33FF33",
          }}
          onMouseOver={(e) => {
            (e.target as HTMLElement).style.background = "rgba(51,255,51,0.2)";
          }}
          onMouseOut={(e) => {
            (e.target as HTMLElement).style.background = "rgba(51,255,51,0.1)";
          }}
        >
          <span>Descargar</span>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </motion.nav>
  );
}
