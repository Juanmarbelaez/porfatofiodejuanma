export type TipoExperiencia = "Creatividad" | "Actividad" | "Servicio";
export type TipoEvidencia = "foto" | "video" | "documento" | "certificado" | "enlace";
export type LONumero = "LO1" | "LO2" | "LO3" | "LO4" | "LO5" | "LO6" | "LO7";

export interface Evidencia {
  id: string;
  nombre: string;
  tipo: TipoEvidencia;
  archivoUrl: string;
  descripcion: string;
  experienciasRelacionadas: string[]; // IDs de experiencias
}

export interface Experiencia {
  id: string;
  fechaPeriodo: string;
  titulo: string;
  tipo: TipoExperiencia;
  descripcion: string;
  proposito: string;
  evidencias: string[]; // URLs o nombres de archivo, max 5
  desafiosHabilidades: string;
  reflexion: string;
  loNumero: LONumero;
  loDemostracion: string;
  tags?: string[];
}

export interface Perfil {
  nombre: string;
  grado: string;
  colegio: string;
  intereses: string[];
  habilidades: string[];
  planes: string[];
  objetivosCAS: string[];
  enfoquePersonal: string;
  metasCrecimiento: string[];
}

export const LO_DESCRIPCIONES: Record<LONumero, string> = {
  LO1: "Identificar las propias fortalezas y desarrollar áreas de crecimiento.",
  LO2: "Demostrar que se ha emprendido un desafío y que se han desarrollado nuevas habilidades.",
  LO3: "Demostrar cómo iniciar y planificar una actividad.",
  LO4: "Mostrar perseverancia y compromiso en las experiencias CAS.",
  LO5: "Demostrar habilidades de trabajo colaborativo y reconocer los beneficios de trabajar con otros.",
  LO6: "Demostrar compromiso con temas de importancia global.",
  LO7: "Reconocer y considerar las cuestiones de ética en las acciones.",
};

// Datos de ejemplo mínimos (marcados como EJEMPLO)
export const perfilInicial: Perfil = {
  nombre: "Nombre del Estudiante",
  grado: "11° / 12°",
  colegio: "Nombre del Colegio",
  intereses: ["Pendiente por completar"],
  habilidades: ["Pendiente por completar"],
  planes: ["Pendiente por completar"],
  objetivosCAS: [
    "Pendiente por completar",
    "Pendiente por completar",
    "Pendiente por completar",
  ],
  enfoquePersonal: "Pendiente por completar — escribe aquí tu enfoque personal en CAS.",
  metasCrecimiento: [
    "Pendiente por completar",
    "Pendiente por completar",
    "Pendiente por completar",
  ],
};

export const experienciasIniciales: Experiencia[] = [
  {
    id: "ejemplo-1",
    fechaPeriodo: "Enero – Marzo 2025",
    titulo: "[EJEMPLO] Taller de pintura comunitaria",
    tipo: "Creatividad",
    descripcion:
      "Participé en un taller de pintura mural en el centro comunitario del barrio. Trabajé con un grupo de 8 personas y mi rol fue diseñar el boceto principal.",
    proposito:
      "Quería explorar mi creatividad fuera del contexto académico y contribuir visualmente a mi comunidad.",
    evidencias: [],
    desafiosHabilidades:
      "El mayor reto fue coordinar las ideas del grupo. Desarrollé habilidades de comunicación y trabajo en equipo.",
    reflexion:
      "Aprendí que el arte puede ser una herramienta de conexión. Crecí en mi capacidad de escuchar ideas diferentes. La próxima vez dedicaría más tiempo a la planificación.",
    loNumero: "LO5",
    loDemostracion:
      "Trabajé de forma colaborativa con personas de diferentes edades y reconocí el valor de integrar distintas perspectivas.",
    tags: ["comunidad", "arte"],
  },
];

export const evidenciasIniciales: Evidencia[] = [];

export const PLANTILLA_EXPERIENCIA = `Fecha/periodo:
Título:
Tipo (C/A/S):
Descripción (qué, dónde, con quién, rol):
Propósito personal:
Evidencias (hasta 5: links o nombres de archivos):
Desafíos y habilidades:
Reflexión personal:
LO elegido (LO1–LO7) + cómo lo demostré:`;
