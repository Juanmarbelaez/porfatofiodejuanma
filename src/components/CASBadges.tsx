import { TipoExperiencia, LONumero } from "@/lib/cas-data";

interface TypeBadgeProps {
  tipo: TipoExperiencia;
  size?: "sm" | "md";
}

const typeStyles: Record<TipoExperiencia, string> = {
  Creatividad: "bg-cas-creativity-bg text-cas-creativity",
  Actividad: "bg-cas-activity-bg text-cas-activity",
  Servicio: "bg-cas-service-bg text-cas-service",
};

export const TypeBadge = ({ tipo, size = "sm" }: TypeBadgeProps) => (
  <span
    className={`inline-flex items-center rounded-full font-medium ${
      size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
    } ${typeStyles[tipo]}`}
  >
    {tipo}
  </span>
);

interface LOBadgeProps {
  lo: LONumero;
  size?: "sm" | "md";
}

export const LOBadge = ({ lo, size = "sm" }: LOBadgeProps) => (
  <span
    className={`inline-flex items-center rounded-full border border-primary/20 bg-primary/5 font-medium text-primary ${
      size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
    }`}
  >
    {lo}
  </span>
);
