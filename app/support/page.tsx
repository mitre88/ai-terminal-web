import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Soporte — AI Terminal",
  description:
    "Soporte tecnico para AI Terminal. FAQ, contacto y documentacion.",
};

export default function Support() {
  return (
    <div className="min-h-screen bg-terminal-bg py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-mono mb-8"
            style={{ color: "#33FF33" }}
          >
            ← Volver
          </Link>
          <span
            className="font-mono text-sm tracking-widest uppercase mb-4 block"
            style={{ color: "#33FF33" }}
          >
            $ man ai-terminal
          </span>
          <h1 className="text-4xl font-bold text-white mb-4">Soporte</h1>
          <p className="text-gray-400">
            Encuentra respuestas rapido. Si no lo encuentras aqui, escribenos.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {[
            {
              icon: "📧",
              title: "Email",
              value: "support@nextechia.com",
              desc: "Respondemos en menos de 24 horas",
              href: "mailto:support@nextechia.com",
              color: "#33FF33",
            },
            {
              icon: "🐦",
              title: "Twitter",
              value: "@NexTechia",
              desc: "Respuesta rapida en dias laborales",
              href: "#",
              color: "#1DA1F2",
            },
          ].map((contact) => (
            <a
              key={contact.title}
              href={contact.href}
              className="block p-6 rounded-xl transition-all"
              style={{
                background: "#111",
                border: "1px solid #222",
              }}
            >
              <div className="text-3xl mb-3">{contact.icon}</div>
              <div className="font-bold text-white mb-1">{contact.title}</div>
              <div
                className="font-mono text-sm mb-2"
                style={{ color: contact.color }}
              >
                {contact.value}
              </div>
              <div className="text-xs text-gray-500">{contact.desc}</div>
            </a>
          ))}
        </div>

        {/* FAQ */}
        <div
          className="mb-4 font-mono text-sm"
          style={{ color: "#33FF33" }}
        >
          $ cat faq.md
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="p-6 rounded-xl"
              style={{ background: "#111", border: "1px solid #1e1e1e" }}
            >
              <h3 className="font-bold text-white mb-2 flex items-start gap-2">
                <span style={{ color: "#33FF33" }} className="font-mono flex-shrink-0">
                  Q:
                </span>
                {faq.q}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed flex items-start gap-2">
                <span style={{ color: "#FFB000" }} className="font-mono flex-shrink-0">
                  A:
                </span>
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        {/* System requirements */}
        <div
          className="mt-8 p-6 rounded-xl"
          style={{
            background: "rgba(51,255,51,0.04)",
            border: "1px solid rgba(51,255,51,0.2)",
          }}
        >
          <h2
            className="font-mono font-bold mb-4"
            style={{ color: "#33FF33" }}
          >
            Requisitos del sistema
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-400 font-mono">
            <div>
              <div className="text-white font-semibold mb-2">iPhone</div>
              <div>iOS 17.0 o superior</div>
              <div>iPhone X o superior</div>
              <div>100 MB espacio libre</div>
            </div>
            <div>
              <div className="text-white font-semibold mb-2">Mac</div>
              <div>macOS 12 Monterey o superior</div>
              <div>Homebrew (para el setup)</div>
              <div>Misma red WiFi o LAN</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const faqs = [
  {
    q: "¿Por que no se conecta despues de escanear el QR?",
    a: "Verifica que tu iPhone y Mac esten en la misma red WiFi. El firewall de macOS debe permitir la conexion. Puedes revisar en Preferencias del Sistema > Seguridad > Firewall.",
  },
  {
    q: "¿Funciona fuera de mi red local?",
    a: "Por defecto AI Terminal funciona en red local. Para acceso remoto puedes configurar port forwarding en tu router o usar un servicio de tunel como Tailscale (guia disponible en docs).",
  },
  {
    q: "¿Mis datos de sesion estan seguros?",
    a: "Si. Todo el trafico va cifrado con SSH. Las llaves de autenticacion se almacenan en el Keychain de iOS con cifrado AES-256. Nunca enviamos datos de sesion a nuestros servidores.",
  },
  {
    q: "¿Puedo conectarme a servidores Linux/VPS?",
    a: "Si, AI Terminal es un cliente SSH estandar. Funciona con cualquier servidor SSH: Mac, Linux, Raspberry Pi, VPS, etc. Solo necesitas agregar la conexion manualmente en lugar de usar QR.",
  },
  {
    q: "¿El QR expira?",
    a: "Si, por seguridad el QR expira en 5 minutos. Puedes generar uno nuevo ejecutando el script nuevamente: aiterminal-setup.sh --qr",
  },
  {
    q: "¿Como cambio el tema?",
    a: "En la app, toca el icono de paleta en la barra superior. Puedes previsualizar cada tema antes de aplicarlo. El tema se guarda automaticamente.",
  },
  {
    q: "¿Los snippets se sincronizan entre dispositivos?",
    a: "En la version 1.0, los snippets son locales. La sincronizacion via iCloud esta planeada para la version 1.1.",
  },
];
