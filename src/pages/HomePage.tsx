import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  experienciasIniciales,
  LO_DESCRIPCIONES,
  LONumero,
  TipoExperiencia,
  perfilInicial,
} from "@/lib/cas-data";
import { ArrowRight, Sparkles, Dumbbell, Heart, CheckCircle2, Circle } from "lucide-react";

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

const tipoBgClasses: Record<TipoExperiencia, string> = {
  Creatividad: "bg-cas-creativity-bg",
  Actividad: "bg-cas-activity-bg",
  Servicio: "bg-cas-service-bg",
};

const allLOs: LONumero[] = ["LO1", "LO2", "LO3", "LO4", "LO5", "LO6", "LO7"];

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

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-4 py-24 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
          Programa CAS — IB
        </p>
        <h1 className="mb-4 font-serif text-6xl tracking-tight sm:text-7xl">
          Portafolio <span className="text-primary">CAS</span>
        </h1>
        <p className="max-w-md text-lg text-muted-foreground">
          {perfilInicial.nombre}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {(["Creatividad", "Actividad", "Servicio"] as TipoExperiencia[]).map(
            (tipo) => {
              const Icon = tipoIcons[tipo];
              return (
                <Link
                  key={tipo}
                  to={`/experiencias#${tipo}`}
                  className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 ${tipoBgClasses[tipo]} transition-all hover:scale-105`}
                >
                  <Icon className={`h-4 w-4 ${tipoColorClasses[tipo]}`} />
                  <span className={`text-sm font-semibold ${tipoColorClasses[tipo]}`}>
                    {counts[tipo]}
                  </span>
                  <span className="text-xs text-muted-foreground">{tipo}</span>
                </Link>
              );
            }
          )}
        </div>
      </section>

      {/* Navegación showcase */}
      <section className="mx-auto max-w-4xl px-4 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { to: "/perfil", label: "Perfil", desc: "Conóceme: intereses, habilidades y objetivos" },
            { to: "/experiencias", label: "Experiencias", desc: "Mi recorrido CAS completo" },
            { to: "/evidencias", label: "Evidencias", desc: "Documentos, fotos y certificados" },
          ].map(({ to, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <h3 className="mb-1 font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                {label}
              </h3>
              <p className="mb-3 text-sm text-muted-foreground">{desc}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Explorar <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Resultados de Aprendizaje */}
      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="mb-6 text-center font-serif text-3xl">
          Resultados de Aprendizaje
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {allLOs.map((lo) => {
            const cubierto = losUsados.has(lo);
            const Wrapper = cubierto ? Link : "div" as any;
            const wrapperProps = cubierto ? { to: `/evidencias#${lo}` } : {};
            return (
              <Wrapper
                key={lo}
                {...wrapperProps}
                className={`flex items-start gap-3 rounded-lg border p-4 text-sm transition-colors ${
                  cubierto
                    ? "border-primary/30 bg-primary/5 hover:border-primary/60 cursor-pointer"
                    : "border-border/50 bg-card"
                }`}
              >
                {cubierto ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" />
                )}
                <div>
                  <span className="font-medium text-foreground">{lo}.</span>{" "}
                  <span className="text-muted-foreground">
                    {LO_DESCRIPCIONES[lo]}
                  </span>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </section>

      {/* Línea de tiempo */}
      {experiencias.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 pb-20">
          <h2 className="mb-6 text-center font-serif text-3xl">
            Línea de Tiempo
          </h2>
          <div className="relative ml-4 border-l border-primary/30 pl-8 space-y-8">
            {experiencias.map((exp) => {
              const Icon = tipoIcons[exp.tipo];
              return (
                <Link
                  key={exp.id}
                  to={`/experiencias/${exp.id}`}
                  className="group relative block"
                >
                  <div className="absolute -left-[2.55rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background">
                    <Icon className={`h-3 w-3 ${tipoColorClasses[exp.tipo]}`} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {exp.fechaPeriodo}
                  </p>
                  <h3 className="mt-1 font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                    {exp.titulo}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {exp.descripcion}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
