"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <path d="M3 10.5h7M3 17h4M7 14v7" />
      </svg>
    ),
    title: "QR Pairing",
    subtitle: "Escanea y conecta en 2 segundos",
    description:
      "Sin contraseñas. Sin configurar SSH manualmente. Ejecuta un script en tu Mac, escanea el QR, listo.",
    accent: "#33FF33",
    tag: "INSTANT",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M7 8l3 3-3 3M12 14h5" />
      </svg>
    ),
    title: "Terminal Completa",
    subtitle: "Colores ANSI, historial, atajos",
    description:
      "256 colores ANSI, scroll infinito, historial persistente, atajos de teclado hardware y software.",
    accent: "#33FF33",
    tag: "FULL XTERM",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path d="M1 6s4-4 11-4 11 4 11 4" />
        <path d="M5 10s3-3 7-3 7 3 7 3" />
        <path d="M9 14s1-1 3-1 3 1 3 1" />
        <circle cx="12" cy="18" r="1" fill="currentColor" />
        <path d="M12 19v-1" strokeWidth={0.5} />
        <path d="M8 22l4-4 4 4" strokeWidth={1.5} />
      </svg>
    ),
    title: "Reconexión Auto",
    subtitle: "¿Perdiste señal? Te reconecta solo",
    description:
      "Cambia de WiFi a 5G y la sesión sigue activa. Reconexión inteligente sin perder el estado del terminal.",
    accent: "#FFB000",
    tag: "SMART",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2C12 2 7 8 7 12s5 10 5 10M12 2c0 0 5 6 5 10s-5 10-5 10" />
        <path d="M2 12h20" />
      </svg>
    ),
    title: "5 Temas",
    subtitle: "Classic, Amber, Matrix, Dracula, Solarized",
    description:
      "Cada tema optimizado para legibilidad. Amber para noches, Matrix para el aesthetic, Dracula para los modernos.",
    accent: "#FF79C6",
    tag: "THEMES",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path d="M5 5l14 14M5 19L19 5" strokeWidth={0.5} opacity={0.3} />
        <path d="M19 5l-7 7-7-7M5 12l7 7 7-7" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="M9 20h6" />
        <path d="M12 4v16" />
      </svg>
    ),
    title: "Snippets",
    subtitle: "Comandos favoritos a un tap",
    description:
      "Guarda tus comandos más usados. Un toque y se ejecutan. Organízalos por categorías.",
    accent: "#FFB000",
    tag: "FAST",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="5" y="11" width="14" height="11" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <circle cx="12" cy="16" r="1.5" fill="currentColor" />
      </svg>
    ),
    title: "Seguro",
    subtitle: "SSH cifrado de extremo a extremo",
    description:
      "Cifrado SSH estándar de la industria. Las llaves nunca salen de tu dispositivo. Zero trust.",
    accent: "#33FF33",
    tag: "ENCRYPTED",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32 bg-terminal-bg">
      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(51,255,51,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-terminal-green tracking-widest uppercase mb-4 block" style={{ color: "#33FF33" }}>
            $ ls features/
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Todo lo que necesitas.
            <br />
            <span style={{ color: "#33FF33" }}>Nada que no uses.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Construido por developers, para developers. Sin bloatware, sin
            suscripciones absurdas.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-hover relative rounded-xl p-6 bg-terminal-card group"
              style={{ background: "#111111" }}
            >
              {/* Tag */}
              <div className="absolute top-4 right-4">
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{
                    background: `${feature.accent}15`,
                    color: feature.accent,
                    border: `1px solid ${feature.accent}30`,
                  }}
                >
                  {feature.tag}
                </span>
              </div>

              {/* Icon */}
              <div
                className="mb-4"
                style={{ color: feature.accent }}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-1">
                {feature.title}
              </h3>
              <p
                className="text-sm font-mono mb-3"
                style={{ color: feature.accent }}
              >
                {feature.subtitle}
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover corner accent */}
              <div
                className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-xl overflow-hidden"
              >
                <div
                  className="absolute bottom-0 right-0 w-full h-full"
                  style={{
                    background: `radial-gradient(circle at bottom right, ${feature.accent}20, transparent 70%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
