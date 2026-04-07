"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const themes = [
  {
    name: "Classic",
    bg: "#0A0A0A",
    fg: "#33FF33",
    prompt: "#33FF33",
    dim: "#1A6B1A",
    desc: "El clasico verde sobre negro. Perfecto para el modo nostalgia.",
  },
  {
    name: "Amber",
    bg: "#0D0800",
    fg: "#FFB000",
    prompt: "#FFC840",
    dim: "#5C4000",
    desc: "Calido y elegante. Ideal para sesiones largas nocturnas.",
  },
  {
    name: "Matrix",
    bg: "#000500",
    fg: "#00FF41",
    prompt: "#00DD30",
    dim: "#003010",
    desc: "Para cuando quieres sentirte Neo.",
  },
  {
    name: "Dracula",
    bg: "#282A36",
    fg: "#F8F8F2",
    prompt: "#BD93F9",
    dim: "#44475A",
    desc: "El tema favorito de los developers modernos.",
  },
  {
    name: "Solarized",
    bg: "#002B36",
    fg: "#839496",
    prompt: "#268BD2",
    dim: "#073642",
    desc: "Disenado para maxima legibilidad con minima fatiga visual.",
  },
];

const DEMO_CONTENT = [
  { type: "prompt", content: "alex@macbook-pro:~/projects$" },
  { type: "cmd", content: " git status" },
  { type: "output", content: "On branch main" },
  { type: "output", content: "Your branch is up to date." },
  { type: "blank", content: "" },
  { type: "prompt", content: "alex@macbook-pro:~/projects$" },
  { type: "cmd", content: " npm run deploy" },
  { type: "success", content: "✓ Deployed to production" },
  { type: "info", content: "  URL: https://app.vercel.app" },
];

export function ThemesShowcase() {
  const [activeTheme, setActiveTheme] = useState(0);
  const theme = themes[activeTheme];

  return (
    <section
      id="themes"
      className="relative py-24 lg:py-32"
      style={{ background: "#0D0D0D" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(51,255,51,0.3), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="font-mono text-sm tracking-widest uppercase mb-4 block"
            style={{ color: "#33FF33" }}
          >
            $ themes --list
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Tu terminal,{" "}
            <span style={{ color: "#33FF33" }}>tu estilo.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            5 temas cuidadosamente disenados. Cambia con un toque.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Theme selector */}
          <div className="flex flex-col gap-3">
            {themes.map((t, i) => (
              <motion.button
                key={t.name}
                onClick={() => setActiveTheme(i)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center gap-4 p-4 rounded-xl text-left transition-all"
                style={{
                  background: i === activeTheme ? `${t.fg}08` : "#111",
                  border: `1px solid ${i === activeTheme ? t.fg + "40" : "#222"}`,
                }}
              >
                {/* Color preview */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: t.bg, border: `2px solid ${t.fg}40` }}
                >
                  <div
                    className="w-4 h-1 rounded"
                    style={{ background: t.fg }}
                  />
                </div>

                <div className="flex-1">
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.desc}</div>
                </div>

                {i === activeTheme && (
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: t.fg, boxShadow: `0 0 8px ${t.fg}` }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Terminal preview */}
          <div className="flex justify-center">
            <div
              className="w-full max-w-md rounded-xl overflow-hidden shadow-2xl"
              style={{
                background: theme.bg,
                border: `1px solid ${theme.fg}20`,
                boxShadow: `0 0 40px ${theme.fg}15`,
              }}
            >
              {/* Window bar */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{ borderColor: `${theme.fg}15`, background: `${theme.bg}dd` }}
              >
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-green-500 opacity-80" />
                </div>
                <span
                  className="font-mono text-xs mx-auto"
                  style={{ color: `${theme.fg}60` }}
                >
                  {theme.name} — AI Terminal
                </span>
              </div>

              {/* Terminal content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-4 font-mono text-sm"
                  style={{ minHeight: 200 }}
                >
                  {DEMO_CONTENT.map((line, i) => {
                    if (line.type === "blank") return <div key={i} className="h-2" />;

                    const color =
                      line.type === "prompt"
                        ? theme.prompt
                        : line.type === "cmd"
                        ? theme.fg
                        : line.type === "success"
                        ? "#50FA7B"
                        : line.type === "info"
                        ? theme.dim
                        : `${theme.fg}90`;

                    return (
                      <div key={i} className="leading-relaxed" style={{ color }}>
                        {line.type === "prompt" ? (
                          <span>
                            <span style={{ color: theme.prompt }}>{line.content}</span>
                          </span>
                        ) : (
                          line.content
                        )}
                      </div>
                    );
                  })}
                  <div className="flex items-center mt-1">
                    <span style={{ color: theme.prompt }}>
                      alex@macbook-pro:~$
                    </span>
                    <span
                      className="ml-1 animate-blink"
                      style={{ color: theme.fg }}
                    >
                      █
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
