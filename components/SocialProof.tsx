"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Carlos M.",
    role: "Backend Engineer",
    text: "Finalmente puedo ver los logs de produccion desde el telefono sin abrirla laptop. Literalmente indispensable.",
    rating: 5,
  },
  {
    name: "Sofia R.",
    role: "DevOps Lead",
    text: "El QR pairing es genial. En 2 segundos estoy dentro de mi servidor. Lo uso todos los dias.",
    rating: 5,
  },
  {
    name: "Diego P.",
    role: "Full Stack Dev",
    text: "Termy me hizo reir en el peor momento. El build fallaba y aparecio con cara triste. 10/10.",
    rating: 5,
  },
];

export function SocialProof() {
  return (
    <section className="relative py-24 bg-terminal-bg">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,176,0,0.3), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {[
            { value: "4.9", label: "Rating App Store", suffix: "★" },
            { value: "10k+", label: "Developers", suffix: "" },
            { value: "< 2s", label: "Para conectar", suffix: "" },
            { value: "0", label: "Setup manual", suffix: " pasos" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl"
              style={{ background: "#111", border: "1px solid #1e1e1e" }}
            >
              <div
                className="text-3xl font-bold font-mono mb-1"
                style={{ color: i % 2 === 0 ? "#33FF33" : "#FFB000" }}
              >
                {stat.value}
                <span className="text-lg">{stat.suffix}</span>
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wider font-mono">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <span
            className="font-mono text-sm tracking-widest uppercase"
            style={{ color: "#33FF33" }}
          >
            $ cat reviews.txt
          </span>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-hover p-6 rounded-xl"
              style={{ background: "#111" }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array(t.rating)
                  .fill(0)
                  .map((_, j) => (
                    <span key={j} style={{ color: "#FFB000" }}>
                      ★
                    </span>
                  ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono"
                  style={{
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    color: "#33FF33",
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
