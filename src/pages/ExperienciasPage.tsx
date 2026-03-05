import { useState, useMemo } from "react";
import {
  experienciasIniciales,
  PLANTILLA_EXPERIENCIA,
  TipoExperiencia,
  LONumero,
} from "@/lib/cas-data";
import ExperienceCard from "@/components/ExperienceCard";
import { TypeBadge, LOBadge } from "@/components/CASBadges";
import { Search, LayoutGrid, Table, Copy, Check, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const tipos: TipoExperiencia[] = ["Creatividad", "Actividad", "Servicio"];
const los: LONumero[] = ["LO1", "LO2", "LO3", "LO4", "LO5", "LO6", "LO7"];

const ExperienciasPage = () => {
  const experiencias = experienciasIniciales;
  const [busqueda, setBusqueda] = useState("");
  const [filtroTipo, setFiltroTipo] = useState<TipoExperiencia | "">("");
  const [filtroLO, setFiltroLO] = useState<LONumero | "">("");
  const [vista, setVista] = useState<"cards" | "table">("cards");
  const [copiado, setCopiado] = useState(false);

  const filtradas = useMemo(() => {
    return experiencias
      .filter((e) => {
        if (filtroTipo && e.tipo !== filtroTipo) return false;
        if (filtroLO && e.loNumero !== filtroLO) return false;
        if (
          busqueda &&
          !e.titulo.toLowerCase().includes(busqueda.toLowerCase()) &&
          !e.descripcion.toLowerCase().includes(busqueda.toLowerCase())
        )
          return false;
        return true;
      })
      .sort((a, b) => a.fechaPeriodo.localeCompare(b.fechaPeriodo));
  }, [experiencias, filtroTipo, filtroLO, busqueda]);

  const copiarPlantilla = () => {
    navigator.clipboard.writeText(PLANTILLA_EXPERIENCIA);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-2 font-serif text-4xl">Experiencias</h1>
      <p className="mb-8 text-muted-foreground">
        Recorrido CAS a través de reflexiones, logros y aprendizajes.
      </p>

      {/* Filtros */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar experiencia..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full rounded-md border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value as TipoExperiencia | "")}
          className="rounded-md border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
        >
          <option value="">Todos los tipos</option>
          {tipos.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={filtroLO}
          onChange={(e) => setFiltroLO(e.target.value as LONumero | "")}
          className="rounded-md border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
        >
          <option value="">Todos los LO</option>
          {los.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <div className="flex items-center gap-1 rounded-md border p-0.5">
          <button
            onClick={() => setVista("cards")}
            className={`rounded p-1.5 ${vista === "cards" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setVista("table")}
            className={`rounded p-1.5 ${vista === "table" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
          >
            <Table className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Vista tarjetas */}
      {vista === "cards" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtradas.map((exp) => (
            <ExperienceCard key={exp.id} experiencia={exp} />
          ))}
          {filtradas.length === 0 && (
            <p className="col-span-2 py-12 text-center text-muted-foreground">
              No hay experiencias que coincidan con los filtros.
            </p>
          )}
        </div>
      ) : (
        /* Vista tabla */
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="border-b bg-secondary">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Título</th>
                <th className="px-4 py-3 text-left font-medium">Tipo</th>
                <th className="px-4 py-3 text-left font-medium">Fecha</th>
                <th className="px-4 py-3 text-left font-medium">LO</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((exp) => (
                <tr key={exp.id} className="border-b last:border-0 hover:bg-secondary/50">
                  <td className="px-4 py-3">
                    <Link to={`/experiencias/${exp.id}`} className="text-primary hover:underline">
                      {exp.titulo}
                    </Link>
                  </td>
                  <td className="px-4 py-3"><TypeBadge tipo={exp.tipo} /></td>
                  <td className="px-4 py-3 text-muted-foreground">{exp.fechaPeriodo}</td>
                  <td className="px-4 py-3"><LOBadge lo={exp.loNumero} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Plantilla para agregar */}
      <div className="mt-12 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-6">
        <h2 className="mb-2 font-serif text-xl">
          Agregar nueva experiencia
        </h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Copia esta plantilla, llénala y pégala para agregar una nueva experiencia.
        </p>
        <div className="relative">
          <pre className="overflow-x-auto rounded-md border bg-card p-4 text-xs leading-relaxed text-muted-foreground">
            {PLANTILLA_EXPERIENCIA}
          </pre>
          <button
            onClick={copiarPlantilla}
            className="absolute right-3 top-3 rounded-md border bg-card p-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            {copiado ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienciasPage;
