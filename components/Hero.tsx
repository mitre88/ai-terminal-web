"use client";

import { motion } from "framer-motion";
import { MatrixRain } from "./MatrixRain";
import { TerminalMockup } from "./TerminalMockup";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-terminal-bg">
      {/* Matrix rain background */}
      <MatrixRain />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(51,255,51,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-semibold border"
                style={{
                  background: "rgba(51,255,51,0.08)",
                  borderColor: "rgba(51,255,51,0.3)",
                  color: "#33FF33",
                }}
              >
                $ SSH · QR · INSTANT
              </span>
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-semibold border"
                style={{
                  background: "rgba(255,176,0,0.08)",
                  borderColor: "rgba(255,176,0,0.3)",
                  color: "#FFB000",
                }}
              >
                iOS 17+
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            >
              <span className="block text-white">Tu Mac.</span>
              <span
                className="block glow-green"
                style={{ color: "#33FF33" }}
              >
                En tu bolsillo.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-gray-400 leading-relaxed mb-10 max-w-lg"
            >
              Conecta tu iPhone a tu Mac con un QR.
              <br />
              <span className="text-gray-300">
                Terminal SSH completa, al instante. Sin configuraciones, sin
                claves, sin drama.
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a href="#" className="btn-terminal text-center inline-block">
                Descargar en App Store
              </a>
              <a
                href="#how-it-works"
                className="btn-amber text-center inline-block"
              >
                Ver como funciona
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-8"
            >
              {[
                { value: "4.9", label: "App Store" },
                { value: "< 2s", label: "para conectar" },
                { value: "5", label: "temas" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-2xl font-bold font-mono"
                    style={{ color: "#33FF33" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 font-mono uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
            style={{ animation: "float 6s ease-in-out infinite" }}
          >
            <TerminalMockup />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-gray-600 uppercase tracking-widest">
            scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-terminal-green to-transparent" style={{ background: "linear-gradient(to bottom, #33FF33, transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
}
