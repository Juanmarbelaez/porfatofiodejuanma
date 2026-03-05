import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  experienciasIniciales,
  LO_DESCRIPCIONES,
  LONumero,
  TipoExperiencia,
} from "@/lib/cas-data";
import { ArrowRight, Sparkles, Dumbbell, Heart, CheckCircle2, Circle } from "lucide-react";

const tipoIcons: Record<TipoExperiencia, typeof Sparkles> = {
  Creatividad: Sparkles,
  Actividad: Dumbbell,
  Servicio: Heart,
};

const tipoColors: Record<TipoExperiencia, string> = {
  Creatividad: "text-cas-creativity",
  Actividad: "text-cas-activity",
  Servicio: "text-cas-service",
};

const HomePage = () => {
  const experiencias = experienciasIniciales;

  const counts = useMemo(() => {
    const c = { Creatividad: 0, Actividad: 0, Servicio: 0 };
    experiencias.forEach((e) => c[e.tipo]++);
    return c;
  }, [experiencias]);

  const losUsados = useMemo(() => {
    const set = new Set<LONumero>();
    experiencias.forEach((e) => set.add(e.loNumero));
    return set;
  }, [experiencias]);

  const allLOs: LONumero[] = ["LO1", "LO2", "LO3", "LO4", "LO5", "LO6", "LO7"];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      {/* Hero */}
      <div className="mb-16 text-center">
        <h1 className="mb-3 font-serif text-5xl tracking-tight">
          Portafolio <span className="text-primary">CAS</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Portafolio personal del estudiante
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/perfil"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Perfil <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/experiencias"
            className="inline-flex items-center gap-2 rounded-md border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            Experiencias <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/evidencias"
            className="inline-flex items-center gap-2 rounded-md border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            Evidencias <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Dashboard */}
      <div className="grid gap-6 sm:grid-cols-3">
        {(["Creatividad", "Actividad", "Servicio"] as TipoExperiencia[]).map(
          (tipo) => {
            const Icon = tipoIcons[tipo];
            return (
              <div
                key={tipo}
                className="rounded-lg border bg-card p-6 text-center"
              >
                <Icon className={`mx-auto mb-2 h-6 w-6 ${tipoColors[tipo]}`} />
                <p className="text-3xl font-bold">{counts[tipo]}</p>
                <p className="text-sm text-muted-foreground">{tipo}</p>
              </div>
            );
          }
        )}
      </div>

      {/* LO Coverage */}
      <div className="mt-8 rounded-lg border bg-card p-6">
        <h2 className="mb-4 font-serif text-xl">
          Cobertura de Resultados de Aprendizaje
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {allLOs.map((lo) => {
            const cubierto = losUsados.has(lo);
            return (
              <div
                key={lo}
                className={`flex items-start gap-3 rounded-md p-3 text-sm ${
                  cubierto ? "bg-primary/5" : "bg-secondary"
                }`}
              >
                {cubierto ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                )}
                <div>
                  <span className="font-medium">{lo}.</span>{" "}
                  <span className="text-muted-foreground">
                    {LO_DESCRIPCIONES[lo]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      {experiencias.length > 0 && (
        <div className="mt-8 rounded-lg border bg-card p-6">
          <h2 className="mb-4 font-serif text-xl">Línea de Tiempo</h2>
          <div className="space-y-3">
            {experiencias.map((exp) => (
              <Link
                key={exp.id}
                to={`/experiencias/${exp.id}`}
                className="flex items-center gap-4 rounded-md p-3 transition-colors hover:bg-secondary"
              >
                <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground min-w-[140px]">
                  {exp.fechaPeriodo}
                </span>
                <span className="text-sm font-medium">{exp.titulo}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
