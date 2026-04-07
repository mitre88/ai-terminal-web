import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terminos de Servicio — AI Terminal",
  description: "Terminos de servicio de AI Terminal.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-terminal-bg py-16 px-6">
      <div className="max-w-3xl mx-auto">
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
            Efectivos desde: Enero 2025
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Terminos de Servicio
          </h1>
          <p className="text-gray-400">
            Al usar AI Terminal aceptas estos terminos. Lee atentamente.
          </p>
        </div>

        <div>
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

        <div
          className="mt-8 p-6 rounded-xl text-center"
          style={{
            background: "rgba(51,255,51,0.04)",
            border: "1px solid rgba(51,255,51,0.2)",
          }}
        >
          <p className="text-gray-400 text-sm">
            Contacto legal:{" "}
            <a
              href="mailto:legal@nextechia.com"
              className="font-mono"
              style={{ color: "#33FF33" }}
            >
              legal@nextechia.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

const sections = [
  {
    title: "1. Aceptacion de terminos",
    content: `Al descargar, instalar o usar AI Terminal, aceptas quedar vinculado por estos Terminos de Servicio. Si no estas de acuerdo, no uses la aplicacion.`,
  },
  {
    title: "2. Descripcion del servicio",
    content: `AI Terminal es una aplicacion iOS que permite conexiones SSH a computadoras Mac mediante emparejamiento por codigo QR.

El servicio incluye:
- Aplicacion iOS nativa
- Script de configuracion para macOS (aiterminal-setup.sh)
- Soporte tecnico basico via email`,
  },
  {
    title: "3. Uso permitido",
    content: `Puedes usar AI Terminal para:

- Conectarte a tu propio Mac o a servidores donde tengas autorizacion.
- Propositos personales y comerciales legitimos.
- Automatizacion de tareas en sistemas que administras.

Prohibido usar AI Terminal para:
- Acceso no autorizado a sistemas de terceros.
- Actividades ilegales de cualquier tipo.
- Distribuir el script de configuracion modificado sin permiso.`,
  },
  {
    title: "4. Propiedad intelectual",
    content: `AI Terminal y todos sus componentes son propiedad de NexTechia. Todos los derechos reservados.

La aplicacion se licencia (no se vende) para tu uso personal bajo estos terminos. No puedes copiar, modificar, distribuir ni hacer ingenieria inversa de la aplicacion.`,
  },
  {
    title: "5. Limitacion de responsabilidad",
    content: `AI Terminal se provee "tal cual". NexTechia no garantiza que:

- La aplicacion sea libre de errores o interrupciones.
- Los resultados sean precisos o confiables.

NexTechia no sera responsable por daños directos, indirectos, incidentales o consecuentes resultantes del uso de la aplicacion, incluyendo perdida de datos.

Eres responsable de la seguridad de tus propios sistemas.`,
  },
  {
    title: "6. Privacidad",
    content: `Tu privacidad es importante. Consulta nuestra Politica de Privacidad para entender como manejamos tu informacion.`,
  },
  {
    title: "7. Modificaciones",
    content: `Nos reservamos el derecho de modificar estos terminos en cualquier momento. Los cambios significativos seran comunicados con al menos 30 dias de anticipacion.

El uso continuo de la aplicacion despues de los cambios constituye aceptacion de los nuevos terminos.`,
  },
  {
    title: "8. Jurisdiccion",
    content: `Estos terminos se rigen por las leyes de Mexico. Cualquier disputa sera resuelta en los tribunales de la Ciudad de Mexico, Mexico.`,
  },
];
