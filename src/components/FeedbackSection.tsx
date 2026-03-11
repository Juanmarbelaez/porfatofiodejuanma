import { useState } from "react";
import { Send, MessageSquare } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FeedbackSection = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Feedback Portafolio CAS — ${name}`);
    const body = encodeURIComponent(`De: ${name}\n\n${message}`);
    window.open(
      `mailto:jmarbelaez@colegiofreinet.edu.co?subject=${subject}&body=${body}`,
      "_blank"
    );
  };

  return (
    <AnimatedSection>
      <section className="mx-auto max-w-xl px-4 pb-20">
        <div className="rounded-2xl border border-border/50 bg-card p-8">
          <div className="mb-6 text-center">
            <MessageSquare className="mx-auto mb-3 h-6 w-6 text-primary" />
            <h2 className="font-serif text-2xl">Déjame tu opinión</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              ¿Comentarios, sugerencias o preguntas? Me encantaría escucharte.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fb-name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Nombre
              </label>
              <input
                id="fb-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label htmlFor="fb-message" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Mensaje
              </label>
              <textarea
                id="fb-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="Escribe tu comentario aquí..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              Enviar feedback
            </button>
          </form>
        </div>
      </section>
    </AnimatedSection>
  );
};

export default FeedbackSection;
