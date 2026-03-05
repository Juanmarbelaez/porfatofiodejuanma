import { useParams, Link } from "react-router-dom";
import { experienciasIniciales, LO_DESCRIPCIONES } from "@/lib/cas-data";
import { TypeBadge, LOBadge } from "@/components/CASBadges";
import {
  ArrowLeft,
  Calendar,
  Target,
  FileText,
  Lightbulb,
  ShieldCheck,
  BookOpen,
  Paperclip,
} from "lucide-react";

const ExperienciaDetallePage = () => {
  const { id } = useParams<{ id: string }>();
  const experiencia = experienciasIniciales.find((e) => e.id === id);

  if (!experiencia) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-muted-foreground">Experiencia no encontrada.</p>
        <Link to="/experiencias" className="mt-4 inline-block text-primary hover:underline">
          Volver a experiencias
        </Link>
      </div>
    );
  }

  const sections = [
    {
      icon: FileText,
      title: "Descripción de la actividad",
      content: experiencia.descripcion,
    },
    {
      icon: Target,
      title: "Propósito personal",
      content: experiencia.proposito,
    },
    {
      icon: ShieldCheck,
      title: "Desafíos y habilidades desarrolladas",
      content: experiencia.desafiosHabilidades,
    },
    {
      icon: Lightbulb,
      title: "Reflexión personal",
      content: experiencia.reflexion,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        to="/experiencias"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Volver a experiencias
      </Link>

      {/* Hero image */}
      {experiencia.imagen && (
        <div className="mb-8 overflow-hidden rounded-xl">
          <img
            src={experiencia.imagen}
            alt={experiencia.titulo}
            className="w-full h-64 sm:h-80 object-cover object-top"
          />
        </div>
      )}

      {/* Encabezado */}
      <div className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <TypeBadge tipo={experiencia.tipo} size="md" />
          <LOBadge lo={experiencia.loNumero} size="md" />
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            {experiencia.fechaPeriodo}
          </span>
        </div>
        <h1 className="font-serif text-3xl">{experiencia.titulo}</h1>
        {experiencia.tags && experiencia.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {experiencia.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Secciones */}
      <div className="space-y-6">
        {sections.map(({ icon: Icon, title, content }) => (
          <div key={title} className="rounded-lg border bg-card p-5">
            <h2 className="mb-2 flex items-center gap-2 font-serif text-lg">
              <Icon className="h-4 w-4 text-primary" />
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
              {content}
            </p>
          </div>
        ))}

        {/* Evidencias */}
        <div className="rounded-lg border bg-card p-5">
          <h2 className="mb-2 flex items-center gap-2 font-serif text-lg">
            <Paperclip className="h-4 w-4 text-primary" />
            Evidencias
          </h2>
          {experiencia.evidencias.length > 0 ? (
            <ul className="space-y-2">
              {experiencia.evidencias.map((ev, i) => (
                <li key={i} className="text-sm text-primary hover:underline">
                  <a href={ev} target="_blank" rel="noopener noreferrer">
                    {ev}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground italic">
              Sin evidencias adjuntas aún.
            </p>
          )}
        </div>

        {/* LO */}
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-5">
          <h2 className="mb-2 flex items-center gap-2 font-serif text-lg">
            <BookOpen className="h-4 w-4 text-primary" />
            Resultado de Aprendizaje — {experiencia.loNumero}
          </h2>
          <p className="mb-2 text-sm font-medium">
            {LO_DESCRIPCIONES[experiencia.loNumero]}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {experiencia.loDemostracion}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExperienciaDetallePage;
