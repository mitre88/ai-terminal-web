import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { TermyMascot } from "@/components/TermyMascot";
import { HowItWorks } from "@/components/HowItWorks";
import { ThemesShowcase } from "@/components/ThemesShowcase";
import { SocialProof } from "@/components/SocialProof";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-terminal-bg min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <TermyMascot />
      <HowItWorks />
      <ThemesShowcase />
      <SocialProof />

      {/* Final CTA Banner */}
      <section
        className="relative py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0A0A0A 0%, #0D120D 50%, #0A0A0A 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(51,255,51,0.06), transparent)",
          }}
        />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs mb-6"
            style={{
              background: "rgba(51,255,51,0.08)",
              border: "1px solid rgba(51,255,51,0.2)",
              color: "#33FF33",
            }}
          >
            <span className="animate-blink">█</span>
            <span>Listo para conectar</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Tu Mac te espera.
            <br />
            <span
              className="glow-green"
              style={{ color: "#33FF33" }}
            >
              ¿Tu iPhone listo?
            </span>
          </h2>

          <p className="text-gray-400 text-lg mb-10">
            Descarga AI Terminal gratis. Conecta tu iPhone a tu Mac en menos de
            2 minutos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="btn-terminal inline-block text-center">
              Descargar en App Store — Gratis
            </a>
          </div>

          <p className="text-gray-600 text-sm mt-6 font-mono">
            macOS 12+ · iOS 17+ · Sin cuenta · Sin suscripcion
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
