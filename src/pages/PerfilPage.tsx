import { perfilInicial } from "@/lib/cas-data";
import { User, Target, Star, BookOpen } from "lucide-react";

const PerfilPage = () => {
  const perfil = perfilInicial;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-8 font-serif text-4xl">Perfil</h1>

      {/* Info básica */}
      <div className="mb-8 rounded-lg border bg-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="font-serif text-2xl">{perfil.nombre}</h2>
            <p className="text-sm text-muted-foreground">
              {perfil.grado} — {perfil.colegio}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Intereses */}
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-3 flex items-center gap-2 font-serif text-lg">
            <Star className="h-4 w-4 text-primary" /> Intereses
          </h3>
          <ul className="space-y-1.5">
            {perfil.intereses.map((item, i) => (
              <li key={i} className="text-sm text-muted-foreground">
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Habilidades */}
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-3 flex items-center gap-2 font-serif text-lg">
            <Target className="h-4 w-4 text-primary" /> Habilidades y Talentos
          </h3>
          <ul className="space-y-1.5">
            {perfil.habilidades.map((item, i) => (
              <li key={i} className="text-sm text-muted-foreground">
                • {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Planes y objetivos */}
      <div className="mt-6 rounded-lg border bg-card p-6">
        <h3 className="mb-3 flex items-center gap-2 font-serif text-lg">
          <BookOpen className="h-4 w-4 text-primary" /> Planes y Objetivos
        </h3>
        <ul className="mb-4 space-y-1.5">
          {perfil.planes.map((item, i) => (
            <li key={i} className="text-sm text-muted-foreground">
              • {item}
            </li>
          ))}
        </ul>
        <h4 className="mb-2 text-sm font-semibold">Objetivos CAS del año</h4>
        <ol className="space-y-1.5">
          {perfil.objetivosCAS.map((obj, i) => (
            <li key={i} className="text-sm text-muted-foreground">
              {i + 1}. {obj}
            </li>
          ))}
        </ol>
      </div>

      {/* Enfoque personal */}
      <div className="mt-6 rounded-lg border bg-card p-6">
        <h3 className="mb-3 font-serif text-lg">Mi Enfoque Personal</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {perfil.enfoquePersonal}
        </p>
      </div>

      {/* Metas de crecimiento */}
      <div className="mt-6 rounded-lg border bg-card p-6">
        <h3 className="mb-3 font-serif text-lg">Metas de Crecimiento</h3>
        <ul className="space-y-2">
          {perfil.metasCrecimiento.map((meta, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {meta}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PerfilPage;
