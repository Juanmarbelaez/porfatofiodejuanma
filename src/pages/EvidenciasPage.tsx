import { experienciasIniciales } from "@/lib/cas-data";
import { Link } from "react-router-dom";
import { Archive } from "lucide-react";

const EvidenciasPage = () => {
  const conImagen = experienciasIniciales.filter((exp) => exp.imagen);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-3 font-serif text-5xl">Evidencias</h1>
        <p className="text-muted-foreground">
          Registro fotográfico de mis experiencias CAS.
        </p>
      </div>

      {conImagen.length === 0 ? (
        <div className="flex flex-col items-center py-20">
          <Archive className="mb-4 h-16 w-16 text-muted-foreground/20" />
          <p className="text-muted-foreground">
            Las evidencias aparecerán aquí conforme se documenten las experiencias.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {conImagen.map((exp) => (
            <Link
              key={exp.id}
              to={`/experiencias/${exp.id}`}
              className="group relative overflow-hidden rounded-xl border border-border/50 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={exp.imagen}
                  alt={exp.titulo}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4 pt-10">
                <h3 className="font-serif text-sm text-foreground group-hover:text-primary transition-colors">
                  {exp.titulo}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default EvidenciasPage;
