import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politica de Privacidad — AI Terminal",
  description: "Politica de privacidad de AI Terminal. Como manejamos tus datos.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-terminal-bg py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-mono mb-8 transition-colors"
            style={{ color: "#33FF33" }}
          >
            ← Volver
          </Link>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-mono mb-4"
            style={{
              background: "rgba(51,255,51,0.08)",
              border: "1px solid rgba(51,255,51,0.2)",
              color: "#33FF33",
            }}
          >
            Ultima actualizacion: Enero 2025
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Politica de Privacidad
          </h1>
          <p className="text-gray-400">
            NexTechia (&ldquo;nosotros&rdquo;) opera la aplicacion AI Terminal.
            Esta pagina informa sobre las politicas relativas a la recopilacion,
            uso y divulgacion de informacion personal.
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          {sections.map((section) => (
            <div
              key={section.title}
              className="mb-8 p-6 rounded-xl"
              style={{ background: "#111", border: "1px solid #1e1e1e" }}
            >
              <h2
                className="text-xl font-bold mb-3 font-mono"
                style={{ color: "#33FF33" }}
              >
                {section.title}
              </h2>
              <div className="text-gray-400 leading-relaxed whitespace-pre-line text-sm">
                {section.content}
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div
          className="mt-8 p-6 rounded-xl text-center"
          style={{
            background: "rgba(51,255,51,0.04)",
            border: "1px solid rgba(51,255,51,0.2)",
          }}
        >
          <p className="text-gray-400 text-sm">
            Preguntas sobre privacidad:{" "}
            <a
              href="mailto:privacy@nextechia.com"
              className="font-mono"
              style={{ color: "#33FF33" }}
            >
              privacy@nextechia.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

const sections = [
  {
    title: "1. Informacion que recopilamos",
    content: `AI Terminal recopila informacion minima para proporcionar el servicio:

- Datos de conexion SSH (host, puerto): almacenados localmente en tu dispositivo, nunca en nuestros servidores.
- Datos de uso anonimos: para mejorar la app (sin informacion personal identificable).
- Reportes de crashes: solo cuando el usuario los envia explicitamente.

NO recopilamos: contenido de tus sesiones SSH, comandos ejecutados, archivos accedidos, ni credenciales.`,
  },
  {
    title: "2. Como usamos la informacion",
    content: `La informacion recopilada se usa exclusivamente para:

- Proveer y mantener el servicio de terminal SSH.
- Mejorar la experiencia de usuario basandose en patrones de uso anonimos.
- Diagnosticar y corregir errores tecnicos.
- Comunicarnos contigo si reportas un problema.`,
  },
  {
    title: "3. Almacenamiento y seguridad",
    content: `Toda la informacion sensible (conexiones, llaves SSH) se almacena exclusivamente en tu dispositivo iOS usando Keychain con cifrado AES-256.

Ningun dato de sesion SSH es transmitido a nuestros servidores. La conexion entre tu iPhone y tu Mac usa cifrado SSH estandar de la industria.`,
  },
  {
    title: "4. Terceros",
    content: `No vendemos, intercambiamos ni transferimos tu informacion personal a terceros.

Podemos usar servicios de analytics anonimos (sin datos personales identificables) para entender como se usa la app.`,
  },
  {
    title: "5. Derechos del usuario",
    content: `Tienes derecho a:

- Acceder a los datos que tenemos sobre ti.
- Solicitar la eliminacion de tus datos.
- Optar por no participar en analytics anonimos (en Ajustes > Privacidad).

Para ejercer estos derechos, contacta: privacy@nextechia.com`,
  },
  {
    title: "6. Menores de edad",
    content: `AI Terminal no esta disenada para menores de 13 anos. No recopilamos intencionalmente informacion de menores.`,
  },
  {
    title: "7. Cambios a esta politica",
    content: `Podemos actualizar esta politica. Los cambios significativos seran notificados via la app o por email. La fecha de ultima actualizacion aparece al inicio de este documento.`,
  },
];
