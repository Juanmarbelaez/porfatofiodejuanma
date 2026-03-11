import { perfilInicial } from "@/lib/cas-data";
import { motion } from "framer-motion";
import { Target, Star, BookOpen, Compass, TrendingUp } from "lucide-react";
import profilePhoto from "@/assets/perfil/profile-photo.jpeg";
import AnimatedSection from "@/components/AnimatedSection";

const PerfilPage = () => {
  const perfil = perfilInicial;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      {/* Header */}
      <div className="mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mx-auto mb-5 h-40 w-40 overflow-hidden rounded-full border-2 border-primary shadow-lg shadow-primary/10"
        >
          <img src={profilePhoto} alt={perfil.nombre} className="h-full w-full object-cover object-center" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-2 font-serif text-5xl"
        >
          {perfil.nombre}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-muted-foreground"
        >
          {perfil.grado} · {perfil.colegio}
        </motion.p>
      </div>

      {/* Enfoque personal */}
      <AnimatedSection>
        <section className="mb-12 text-center">
          <blockquote className="mx-auto max-w-xl border-l-2 border-primary pl-6 text-left italic text-muted-foreground leading-relaxed">
            {perfil.enfoquePersonal}
          </blockquote>
        </section>
      </AnimatedSection>

      {/* Grid de listas */}
      <div className="grid gap-8 sm:grid-cols-2">
        <AnimatedSection delay={0}>
          <section>
            <h2 className="mb-4 flex items-center gap-2 font-serif text-xl">
              <Star className="h-4 w-4 text-primary" /> Intereses
            </h2>
            <ul className="space-y-2">
              {perfil.intereses.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <section>
            <h2 className="mb-4 flex items-center gap-2 font-serif text-xl">
              <Target className="h-4 w-4 text-primary" /> Habilidades y Talentos
            </h2>
            <ul className="space-y-2">
              {perfil.habilidades.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </AnimatedSection>
      </div>

      {/* Planes y objetivos */}
      <AnimatedSection>
        <section className="mt-12">
          <h2 className="mb-4 flex items-center gap-2 font-serif text-xl">
            <BookOpen className="h-4 w-4 text-primary" /> Planes y Objetivos
          </h2>
          <ul className="mb-6 space-y-2">
            {perfil.planes.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Objetivos CAS del año
          </h3>
          <ol className="space-y-2">
            {perfil.objetivosCAS.map((obj, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                {obj}
              </li>
            ))}
          </ol>
        </section>
      </AnimatedSection>

      {/* Metas de crecimiento */}
      <AnimatedSection>
        <section className="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 flex items-center gap-2 font-serif text-xl">
            <TrendingUp className="h-4 w-4 text-primary" /> Metas de Crecimiento
          </h2>
          <ul className="space-y-3">
            {perfil.metasCrecimiento.map((meta, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {meta}
              </li>
            ))}
          </ul>
        </section>
      </AnimatedSection>
    </div>
  );
};

export default PerfilPage;
