import { Link } from "react-router-dom";
import { Experiencia } from "@/lib/cas-data";
import { TypeBadge, LOBadge } from "./CASBadges";
import { Calendar } from "lucide-react";

interface ExperienceCardProps {
  experiencia: Experiencia;
}

const ExperienceCard = ({ experiencia }: ExperienceCardProps) => {
  return (
    <Link
      to={`/experiencias/${experiencia.id}`}
      className="group block rounded-lg border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <TypeBadge tipo={experiencia.tipo} />
        <LOBadge lo={experiencia.loNumero} />
      </div>
      <h3 className="mb-1 font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors">
        {experiencia.titulo}
      </h3>
      <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Calendar className="h-3.5 w-3.5" />
        {experiencia.fechaPeriodo}
      </div>
      <p className="line-clamp-2 text-sm text-muted-foreground">
        {experiencia.descripcion}
      </p>
    </Link>
  );
};

export default ExperienceCard;
