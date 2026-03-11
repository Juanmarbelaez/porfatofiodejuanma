import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageSquare, CheckCircle2, Loader2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FeedbackSection = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://formsubmit.co/ajax/jmarbelaez@colegiofreinet.edu.co", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          message,
          _subject: `Feedback Portafolio CAS — ${name}`,
        }),
      });

      if (res.ok) {
        setStatus("sent");
        setName("");
        setMessage("");
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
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

          {status === "sent" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              className="flex flex-col items-center gap-2 py-8 text-center"
            >
              <CheckCircle2 className="h-10 w-10 text-primary" />
              <p className="font-medium text-foreground">¡Gracias por tu feedback!</p>
              <p className="text-sm text-muted-foreground">Tu mensaje fue enviado correctamente.</p>
            </motion.div>
          ) : (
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
                  disabled={status === "sending"}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors disabled:opacity-50"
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
                  disabled={status === "sending"}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none disabled:opacity-50"
                  placeholder="Escribe tu comentario aquí..."
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enviando…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Enviar feedback
                  </>
                )}
              </button>
              {status === "error" && (
                <p className="text-center text-xs text-destructive">
                  Hubo un error al enviar. Intenta de nuevo.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
};

export default FeedbackSection;
