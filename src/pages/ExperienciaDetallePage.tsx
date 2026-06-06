import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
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
    { icon: FileText, title: "Descripción de la actividad", content: experiencia.descripcion },
    { icon: Target, title: "Propósito personal", content: experiencia.proposito },
    { icon: ShieldCheck, title: "Desafíos y habilidades desarrolladas", content: experiencia.desafiosHabilidades },
    { icon: Lightbulb, title: "Reflexión personal", content: experiencia.reflexion },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        to="/experiencias"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Volver a experiencias
      </Link>

      {experiencia.imagen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="mb-8 overflow-hidden rounded-xl"
        >
          {experiencia.imagen.match(/\.mp4($|\?)/i) ? (
            <video
              src={experiencia.imagen}
              controls
              playsInline
              preload="metadata"
              className="w-full h-auto rounded-xl bg-black"
            />
          ) : (
            <img src={experiencia.imagen} alt={experiencia.titulo} className="w-full h-auto rounded-xl" />
          )}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-8"
      >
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
              <span key={tag} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      <div className="space-y-6">
        {sections.map(({ icon: Icon, title, content }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            className="rounded-lg border bg-card p-5"
          >
            <h2 className="mb-2 flex items-center gap-2 font-serif text-lg">
              <Icon className="h-4 w-4 text-primary" />
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">{content}</p>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="rounded-lg border border-primary/20 bg-primary/5 p-5"
        >
          <h2 className="mb-2 flex items-center gap-2 font-serif text-lg">
            <BookOpen className="h-4 w-4 text-primary" />
            Resultado de Aprendizaje — {experiencia.loNumero}
          </h2>
          <p className="mb-2 text-sm font-medium">{LO_DESCRIPCIONES[experiencia.loNumero]}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{experiencia.loDemostracion}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ExperienciaDetallePage;
