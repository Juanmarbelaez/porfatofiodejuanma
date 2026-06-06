import { useEffect } from "react";
import { experienciasIniciales, TipoExperiencia } from "@/lib/cas-data";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { TypeBadge, LOBadge } from "@/components/CASBadges";
import { Calendar, Sparkles, Dumbbell, Heart } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const tipos: TipoExperiencia[] = ["Creatividad", "Actividad", "Servicio"];

const tipoIcons: Record<TipoExperiencia, typeof Sparkles> = {
  Creatividad: Sparkles,
  Actividad: Dumbbell,
  Servicio: Heart,
};

const tipoColorClasses: Record<TipoExperiencia, string> = {
  Creatividad: "text-cas-creativity",
  Actividad: "text-cas-activity",
  Servicio: "text-cas-service",
};

const ExperienciasPage = () => {
  const experiencias = experienciasIniciales;
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 300);
      }
    }
  }, [location.hash]);

  const grouped = tipos
    .map((tipo) => ({
      tipo,
      experiencias: experiencias.filter((exp) => exp.tipo === tipo),
    }))
    .filter((g) => g.experiencias.length > 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <AnimatedSection>
        <div className="mb-12 text-center">
          <h1 className="mb-3 font-serif text-5xl">Experiencias</h1>
          <p className="text-muted-foreground">
            Mi recorrido CAS a través de reflexiones, logros y aprendizajes.
          </p>
        </div>
      </AnimatedSection>

      {experiencias.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">
          Próximamente se agregarán experiencias.
        </p>
      ) : (
        <div className="space-y-12">
          {grouped.map(({ tipo, experiencias }) => {
            const Icon = tipoIcons[tipo];
            return (
              <section key={tipo} id={tipo} className="scroll-mt-24">
                <AnimatedSection>
                  <div className="mb-4 flex items-center gap-3">
                    <Icon className={`h-5 w-5 ${tipoColorClasses[tipo]}`} />
                    <h2 className="font-serif text-2xl text-foreground">{tipo}</h2>
                    <span className="text-sm text-muted-foreground">({experiencias.length})</span>
                  </div>
                </AnimatedSection>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {experiencias.map((exp, i) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                    >
                      <Link
                        to={`/experiencias/${exp.id}`}
                        className="group block overflow-hidden rounded-xl border border-border/50 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
                      >
                        {exp.imagen && (
                          <div className="aspect-square overflow-hidden">
                            {exp.imagen.match(/\.mp4($|\?)/i) ? (
                              <video
                                src={exp.imagen}
                                controls
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover object-top bg-black"
                              />
                            ) : (
                              <img
                                src={exp.imagen}
                                alt={exp.titulo}
                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                              />
                            )}
                          </div>
                        )}
                        <div className="p-4">
                          <div className="mb-2 flex flex-wrap items-center gap-1.5">
                            <TypeBadge tipo={exp.tipo} />
                            <LOBadge lo={exp.loNumero} />
                          </div>
                          <h2 className="mb-1 font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                            {exp.titulo}
                          </h2>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {exp.fechaPeriodo}
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExperienciasPage;
