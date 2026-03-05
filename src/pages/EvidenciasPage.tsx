import { evidenciasIniciales, experienciasIniciales } from "@/lib/cas-data";
import { Archive, Image, Video, FileText, Award, ExternalLink } from "lucide-react";

const tipoIconos = {
  foto: Image,
  video: Video,
  documento: FileText,
  certificado: Award,
  enlace: ExternalLink,
};

const EvidenciasPage = () => {
  const evidencias = evidenciasIniciales;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-3 font-serif text-5xl">Evidencias</h1>
        <p className="text-muted-foreground">
          Documentos, fotografías, certificados y recursos de mis experiencias CAS.
        </p>
      </div>

      {evidencias.length === 0 ? (
        <div className="flex flex-col items-center py-20">
          <Archive className="mb-4 h-16 w-16 text-muted-foreground/20" />
          <p className="text-muted-foreground">
            Las evidencias aparecerán aquí conforme se documenten las experiencias.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {evidencias.map((ev) => {
            const Icon = tipoIconos[ev.tipo] || FileText;
            return (
              <div key={ev.id} className="rounded-xl border border-border/50 bg-card p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs capitalize text-muted-foreground">
                    {ev.tipo}
                  </span>
                </div>
                <h3 className="mb-1 font-medium text-foreground">{ev.nombre}</h3>
                <p className="mb-3 text-sm text-muted-foreground">{ev.descripcion}</p>
                {ev.archivoUrl && (
                  <a
                    href={ev.archivoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    Ver evidencia →
                  </a>
                )}
                {ev.experienciasRelacionadas.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {ev.experienciasRelacionadas.map((expId) => {
                      const exp = experienciasIniciales.find((e) => e.id === expId);
                      return exp ? (
                        <span
                          key={expId}
                          className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary"
                        >
                          {exp.titulo}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EvidenciasPage;
