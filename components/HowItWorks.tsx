"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: 'Ejecuta aiterminal-setup.sh en tu Mac',
    description:
      "Un script de una linea. Instala el servidor SSH ligero, configura el puerto y genera el QR de emparejamiento.",
    code: "curl -fsSL https://aiterminal.app/setup.sh | bash",
    accent: "#33FF33",
  },
  {
    number: "02",
    title: "Escanea el QR con tu iPhone",
    description:
      "Abre AI Terminal, toca el boton de escanear, apunta la camara al QR en tu Mac. La conexion se establece en menos de 2 segundos.",
    code: "$ Connecting... ✓ Authenticated",
    accent: "#FFB000",
  },
  {
    number: "03",
    title: "Tu Mac en tu bolsillo",
    description:
      "Terminal completamente funcional. Corre comandos, edita archivos, mata procesos, todo desde tu iPhone.",
    code: "alex@macbook-pro:~$ _",
    accent: "#33FF33",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 lg:py-32 bg-terminal-bg"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,176,0,0.3), transparent)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="font-mono text-sm tracking-widest uppercase mb-4 block"
            style={{ color: "#FFB000" }}
          >
            $ cat how-it-works.md
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Tres pasos.{" "}
            <span style={{ color: "#FFB000" }}>Listo.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Sin configurar SSH en tu router. Sin memorizar IPs. Sin excusas.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-8 top-8 bottom-8 w-px hidden lg:block"
            style={{
              background:
                "linear-gradient(to bottom, #33FF33, #FFB000, #33FF33)",
              opacity: 0.3,
            }}
          />

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex gap-6 lg:gap-10 items-start"
              >
                {/* Step number */}
                <div className="flex-shrink-0">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center font-mono font-bold text-lg relative z-10"
                    style={{
                      background: "#111",
                      border: `2px solid ${step.accent}40`,
                      color: step.accent,
                      boxShadow: `0 0 20px ${step.accent}20`,
                    }}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Code snippet */}
                  <div
                    className="inline-flex items-center gap-3 px-4 py-3 rounded-lg font-mono text-sm"
                    style={{
                      background: "#0D0D0D",
                      border: `1px solid ${step.accent}30`,
                      color: step.accent,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{
                        background: step.accent,
                        boxShadow: `0 0 6px ${step.accent}`,
                      }}
                    />
                    {step.code}
                    {i === 2 && (
                      <span
                        className="animate-blink"
                        style={{ color: "#33FF33" }}
                      >
                        █
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <a href="#" className="btn-terminal inline-block">
            Empezar ahora — Gratis
          </a>
          <p className="text-gray-600 text-sm mt-4 font-mono">
            Compatible con macOS 12+ · Requiere iOS 17+
          </p>
        </motion.div>
      </div>
    </section>
  );
}
