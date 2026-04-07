"use client";

import { useEffect, useState } from "react";

const DEMO_LINES = [
  { prefix: "guest@macbook", path: "~", cmd: "ssh localhost -p 2222", delay: 0 },
  { prefix: null, path: null, cmd: "Connecting to AI Terminal...", delay: 800, style: "dim" },
  { prefix: null, path: null, cmd: "✓ QR paired — authenticated", delay: 1400, style: "green" },
  { prefix: "alex@macbook-pro", path: "~", cmd: "ls -la projects/", delay: 2200 },
  { prefix: null, path: null, cmd: "drwxr-xr-x  NexTechia/", delay: 2800, style: "amber" },
  { prefix: null, path: null, cmd: "drwxr-xr-x  AITerminal/", delay: 3000, style: "amber" },
  { prefix: null, path: null, cmd: "-rw-r--r--  package.json", delay: 3200 },
  { prefix: "alex@macbook-pro", path: "~/projects/AITerminal", cmd: "npm run build", delay: 4000 },
  { prefix: null, path: null, cmd: "▶ Building production bundle...", delay: 4600, style: "dim" },
  { prefix: null, path: null, cmd: "✓ Compiled in 2.1s", delay: 5800, style: "green" },
  { prefix: "alex@macbook-pro", path: "~/projects/AITerminal", cmd: "", delay: 6600, cursor: true },
];

export function TerminalMockup() {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    DEMO_LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        setVisibleLines(i + 1);
      }, line.delay);
      timers.push(t);
    });

    // Loop
    const loop = setTimeout(() => {
      setVisibleLines(0);
    }, 8000);
    timers.push(loop);

    return () => timers.forEach(clearTimeout);
  }, [visibleLines === 0 ? "reset" : "running"]);

  // Reset loop
  useEffect(() => {
    if (visibleLines === 0) {
      const t = setTimeout(() => setVisibleLines(1), 100);
      return () => clearTimeout(t);
    }
  }, [visibleLines]);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* iPhone frame */}
      <div className="relative mx-auto" style={{ maxWidth: 320 }}>
        {/* Phone outer */}
        <div
          className="relative rounded-[44px] p-[3px]"
          style={{
            background: "linear-gradient(145deg, #2a2a2a, #111, #2a2a2a)",
            boxShadow:
              "0 0 0 1px #333, 0 30px 80px rgba(0,0,0,0.8), 0 0 60px rgba(51,255,51,0.15)",
          }}
        >
          {/* Screen */}
          <div
            className="relative rounded-[42px] overflow-hidden bg-black scanlines"
            style={{ aspectRatio: "9/19.5", background: "#050505" }}
          >
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-10" />

            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-4 pb-1">
              <span className="text-white text-xs font-medium" style={{ fontSize: 11 }}>9:41</span>
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5 items-end">
                  {[3, 5, 7, 9].map((h, i) => (
                    <div key={i} className="w-1 bg-white rounded-sm" style={{ height: h, opacity: i < 3 ? 1 : 0.3 }} />
                  ))}
                </div>
                <svg className="w-4 h-3 text-white ml-1" fill="currentColor" viewBox="0 0 24 18">
                  <rect x="0" y="6" width="18" height="12" rx="2" fill="currentColor" opacity="0.3" />
                  <rect x="1" y="7" width="14" height="10" rx="1" fill="currentColor" />
                  <rect x="18" y="9" width="2" height="6" rx="1" fill="currentColor" opacity="0.6" />
                </svg>
              </div>
            </div>

            {/* Terminal header */}
            <div
              className="flex items-center gap-2 px-4 py-2 border-b"
              style={{ borderColor: "#1a1a1a", background: "#0D0D0D" }}
            >
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: "#FF5F57" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "#FEBC2E" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "#28C840" }} />
              </div>
              <span className="font-mono text-xs text-gray-500 mx-auto">AI Terminal</span>
            </div>

            {/* Terminal content */}
            <div className="p-3 font-mono overflow-hidden" style={{ fontSize: 10, lineHeight: 1.6 }}>
              {DEMO_LINES.slice(0, visibleLines).map((line, i) => {
                if (line.prefix) {
                  return (
                    <div key={i} className="flex flex-wrap gap-1 mb-0.5">
                      <span style={{ color: "#33FF33" }}>{line.prefix}</span>
                      <span style={{ color: "#666" }}>:</span>
                      <span style={{ color: "#6699FF" }}>{line.path}</span>
                      <span style={{ color: "#666" }}>$</span>
                      <span className="text-gray-200 flex items-center gap-1">
                        {line.cmd}
                        {line.cursor && <span className="animate-blink" style={{ color: "#33FF33" }}>█</span>}
                      </span>
                    </div>
                  );
                }
                return (
                  <div
                    key={i}
                    className="mb-0.5 pl-2"
                    style={{
                      color:
                        line.style === "green"
                          ? "#33FF33"
                          : line.style === "amber"
                          ? "#FFB000"
                          : line.style === "dim"
                          ? "#555"
                          : "#bbb",
                    }}
                  >
                    {line.cmd}
                  </div>
                );
              })}
            </div>

            {/* Bottom home indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white opacity-30" />
          </div>
        </div>

        {/* Glow under phone */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-8 rounded-full blur-xl"
          style={{ background: "rgba(51,255,51,0.2)" }}
        />
      </div>
    </div>
  );
}
