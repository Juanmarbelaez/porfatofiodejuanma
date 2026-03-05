import { experienciasIniciales, TipoExperiencia } from "@/lib/cas-data";
import { Link } from "react-router-dom";
import { TypeBadge, LOBadge } from "@/components/CASBadges";
import { Calendar, ArrowRight, Sparkles, Dumbbell, Heart } from "lucide-react";

const tipoIcons: Record<TipoExperiencia, typeof Sparkles> = {
  Creatividad: Sparkles,
  Actividad: Dumbbell,
  Servicio: Heart,
};

const ExperienciasPage = () => {
  const experiencias = experienciasIniciales;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-3 font-serif text-5xl">Experiencias</h1>
        <p className="text-muted-foreground">
          Mi recorrido CAS a través de reflexiones, logros y aprendizajes.
        </p>
      </div>

      {experiencias.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">
          Próximamente se agregarán experiencias.
        </p>
      ) : (
        <div className="space-y-6">
          {experiencias.map((exp) => {
            const Icon = tipoIcons[exp.tipo];
            return (
              <Link
                key={exp.id}
                to={`/experiencias/${exp.id}`}
                className="group block overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                {exp.imagen && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={exp.imagen}
                      alt={exp.titulo}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <TypeBadge tipo={exp.tipo} />
                        <LOBadge lo={exp.loNumero} />
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {exp.fechaPeriodo}
                        </span>
                      </div>
                      <h2 className="mb-2 font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                        {exp.titulo}
                      </h2>
                      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {exp.descripcion}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground/30 transition-all group-hover:text-primary group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExperienciasPage;
