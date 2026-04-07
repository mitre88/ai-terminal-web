"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

type Mood = "idle" | "happy" | "thinking" | "excited" | "encouraging";

const moods: { mood: Mood; label: string; phrase: string; color: string }[] = [
  {
    mood: "idle",
    label: "Esperando...",
    phrase: "Listo para conectar.",
    color: "#33FF33",
  },
  {
    mood: "happy",
    label: "Conectado!",
    phrase: "Tu Mac esta en linea!",
    color: "#33FF33",
  },
  {
    mood: "thinking",
    label: "Procesando...",
    phrase: "Ejecutando comando...",
    color: "#FFB000",
  },
  {
    mood: "excited",
    label: "Exito!",
    phrase: "Compilacion exitosa!",
    color: "#FF79C6",
  },
  {
    mood: "encouraging",
    label: "Error",
    phrase: "No te rindas, intenta otra vez!",
    color: "#FF5555",
  },
];

function TermyFace({ mood }: { mood: Mood }) {
  const isThinking = mood === "thinking";
  const isExcited = mood === "excited";
  const isHappy = mood === "happy" || mood === "encouraging";

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Body — terminal rectangle */}
      <rect x="8" y="12" width="64" height="56" rx="6" fill="#0D0D0D" />
      <rect x="8" y="12" width="64" height="56" rx="6" stroke="#33FF33" strokeWidth="1.5" />

      {/* Screen scanlines */}
      {[18, 22, 26, 30, 34, 38, 42, 46, 50, 54, 58].map((y) => (
        <line
          key={y}
          x1="10"
          y1={y}
          x2="70"
          y2={y}
          stroke="#33FF33"
          strokeWidth="0.3"
          opacity="0.08"
        />
      ))}

      {/* Title bar */}
      <rect x="8" y="12" width="64" height="14" rx="6" fill="#1A1A1A" />
      <rect x="8" y="19" width="64" height="7" fill="#1A1A1A" />

      {/* Traffic lights */}
      <circle cx="18" cy="19" r="3" fill="#FF5F57" />
      <circle cx="26" cy="19" r="3" fill="#FEBC2E" />
      <circle cx="34" cy="19" r="3" fill="#28C840" />

      {/* Title */}
      <text x="44" y="22" fontSize="5" fill="#555" textAnchor="middle" fontFamily="monospace">
        Termy v1.0
      </text>

      {/* Eyes */}
      {/* Left eye */}
      <rect
        x="20"
        y="30"
        width="12"
        height={isThinking ? 2 : 10}
        rx="2"
        fill="#33FF33"
        style={{ transition: "height 0.2s" }}
      />
      {/* Right eye */}
      <rect
        x="48"
        y="30"
        width="12"
        height={isThinking ? 2 : 10}
        rx="2"
        fill="#33FF33"
        style={{ transition: "height 0.2s" }}
      />

      {/* Eye shine */}
      {!isThinking && (
        <>
          <rect x="28" y="31" width="2" height="2" rx="0.5" fill="#CCFFCC" opacity="0.8" />
          <rect x="56" y="31" width="2" height="2" rx="0.5" fill="#CCFFCC" opacity="0.8" />
        </>
      )}

      {/* Thinking dots */}
      {isThinking && (
        <>
          <circle cx="26" cy="33" r="1.5" fill="#FFB000" />
          <circle cx="40" cy="33" r="1.5" fill="#FFB000" opacity="0.6" />
          <circle cx="54" cy="33" r="1.5" fill="#FFB000" opacity="0.3" />
        </>
      )}

      {/* Mouth */}
      {isHappy || isExcited ? (
        // Happy smile
        <path
          d="M28 52 Q40 60 52 52"
          stroke="#33FF33"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      ) : isThinking ? (
        // Flat line
        <line x1="28" y1="54" x2="52" y2="54" stroke="#FFB000" strokeWidth="2" strokeLinecap="round" />
      ) : (
        // Neutral smile
        <path
          d="M28 52 Q40 57 52 52"
          stroke="#33FF33"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Blush for excited */}
      {isExcited && (
        <>
          <circle cx="22" cy="44" r="4" fill="#FF79C6" opacity="0.3" />
          <circle cx="58" cy="44" r="4" fill="#FF79C6" opacity="0.3" />
        </>
      )}

      {/* Cursor blink on body */}
      <rect x="14" y="62" width="6" height="2" rx="0.5" fill="#33FF33" opacity="0.7" />

      {/* Bottom stand */}
      <rect x="32" y="68" width="16" height="4" rx="2" fill="#1A1A1A" stroke="#222" strokeWidth="1" />
      <rect x="24" y="72" width="32" height="3" rx="1.5" fill="#1A1A1A" stroke="#222" strokeWidth="1" />
    </svg>
  );
}

export function TermyMascot() {
  const [currentMoodIndex, setCurrentMoodIndex] = useState(0);
  const [blinkVisible, setBlinkVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMoodIndex((i) => (i + 1) % moods.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Blink
  useEffect(() => {
    const blink = () => {
      setBlinkVisible(false);
      setTimeout(() => setBlinkVisible(true), 150);
    };
    const t = setInterval(blink, 3000 + Math.random() * 2000);
    return () => clearInterval(t);
  }, []);

  const current = moods[currentMoodIndex];

  return (
    <section
      id="mascot"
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
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(51,255,51,0.3), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Mascot visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Termy */}
            <div className="relative">
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-full blur-3xl"
                style={{
                  background: `radial-gradient(circle, ${current.color}20, transparent 70%)`,
                  transition: "background 0.5s",
                }}
              />

              {/* Face */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-48 h-48"
              >
                <TermyFace mood={blinkVisible ? current.mood : "thinking"} />
              </motion.div>
            </div>

            {/* Speech bubble */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.mood}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative px-6 py-3 rounded-xl font-mono text-sm"
                style={{
                  background: "#111",
                  border: `1px solid ${current.color}40`,
                  color: current.color,
                }}
              >
                <span>{current.phrase}</span>
                <span className="animate-blink ml-1">_</span>
                {/* Tail */}
                <div
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-2"
                  style={{
                    background: current.color,
                    clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                    opacity: 0.4,
                  }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Mood selector dots */}
            <div className="flex gap-2">
              {moods.map((m, i) => (
                <button
                  key={m.mood}
                  onClick={() => setCurrentMoodIndex(i)}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i === currentMoodIndex ? current.color : "#333",
                    boxShadow:
                      i === currentMoodIndex
                        ? `0 0 8px ${current.color}`
                        : "none",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span
              className="font-mono text-sm tracking-widest uppercase mb-4 block"
              style={{ color: "#33FF33" }}
            >
              $ whoami
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Conoce a{" "}
              <span className="glow-green" style={{ color: "#33FF33" }}>
                Termy
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Tu companero de terminal. Termy te anima cuando el build falla, te
              celebra cuando el deploy va bien, y siempre esta ahi para guiarte.
            </p>

            {/* Mood states */}
            <div className="grid grid-cols-2 gap-3">
              {moods.map((m, i) => (
                <motion.div
                  key={m.mood}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setCurrentMoodIndex(i)}
                  className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all"
                  style={{
                    background:
                      i === currentMoodIndex
                        ? `${m.color}10`
                        : "#111",
                    border: `1px solid ${i === currentMoodIndex ? m.color + "40" : "#222"}`,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: m.color, boxShadow: `0 0 6px ${m.color}` }}
                  />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {m.label}
                    </div>
                    <div
                      className="text-xs font-mono"
                      style={{ color: m.color, opacity: 0.7 }}
                    >
                      {m.phrase}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
