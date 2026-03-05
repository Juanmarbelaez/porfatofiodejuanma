export type TipoExperiencia = "Creatividad" | "Actividad" | "Servicio";
export type TipoEvidencia = "foto" | "video" | "documento" | "certificado" | "enlace";
export type LONumero = "LO1" | "LO2" | "LO3" | "LO4" | "LO5" | "LO6" | "LO7";

export interface Evidencia {
  id: string;
  nombre: string;
  tipo: TipoEvidencia;
  archivoUrl: string;
  descripcion: string;
  experienciasRelacionadas: string[];
}

export interface Experiencia {
  id: string;
  fechaPeriodo: string;
  titulo: string;
  tipo: TipoExperiencia;
  descripcion: string;
  proposito: string;
  evidencias: string[];
  desafiosHabilidades: string;
  reflexion: string;
  loNumero: LONumero;
  loDemostracion: string;
  tags?: string[];
  imagen?: string;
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

import imgRepresentante from "@/assets/experiencias/representante-curso.jpeg";
import imgPresidente from "@/assets/experiencias/presidente-comite.jpeg";
import imgGimnasio from "@/assets/experiencias/entrenamiento-gimnasio.jpeg";
import imgPodcast from "@/assets/experiencias/podcast-dayana.jpeg";
import imgMacroproyecto from "@/assets/experiencias/macroproyecto-colombia.png";
import imgFundamental from "@/assets/experiencias/prelanzamiento-fundamental.jpeg";

export const experienciasIniciales: Experiencia[] = [
  {
    id: "representante-curso",
    fechaPeriodo: "23 de octubre de 2025 (año escolar 2025–2026)",
    titulo: "Representante del curso (Décimo B)",
    tipo: "Servicio",
    descripcion:
      "Actué como enlace entre estudiantes y docentes; comuniqué información, coordiné actividades y apoyé la convivencia del grupo.",
    proposito:
      "Pendiente por completar — describe tu motivación personal para asumir este rol.",
    evidencias: [],
    desafiosHabilidades:
      "Pendiente por completar — describe los desafíos que enfrentaste y las habilidades que desarrollaste.",
    reflexion:
      "Pendiente por completar — reflexiona sobre lo que aprendiste y cómo creciste.",
    loNumero: "LO1",
    loDemostracion:
      "Pendiente por completar — explica cómo identificaste tus fortalezas y áreas de crecimiento en esta experiencia.",
    tags: ["liderazgo", "servicio", "comunicación"],
    imagen: imgRepresentante,
  },
  {
    id: "presidente-comite",
    fechaPeriodo: "23 de octubre de 2025",
    titulo: "Presidente del Comité Escolar de Convivencia",
    tipo: "Actividad",
    descripcion:
      "Lideré reuniones, apoyé mediación de conflictos y colaboré con convivencia/coordinación para mejorar el ambiente escolar.",
    proposito:
      "Pendiente por completar — describe tu motivación personal para liderar este comité.",
    evidencias: [],
    desafiosHabilidades:
      "Pendiente por completar — describe los desafíos que enfrentaste y las habilidades que desarrollaste.",
    reflexion:
      "Pendiente por completar — reflexiona sobre lo que aprendiste y cómo creciste.",
    loNumero: "LO7",
    loDemostracion:
      "Pendiente por completar — explica cómo reconociste y consideraste las cuestiones éticas en tus acciones.",
    tags: ["liderazgo", "ética", "convivencia"],
    imagen: imgPresidente,
  },
  {
    id: "entrenamiento-gimnasio",
    fechaPeriodo: "3 de junio de 2023 – 4 de diciembre de 2025 (continúa)",
    titulo: "Entrenamiento constante en el gimnasio",
    tipo: "Actividad",
    descripcion:
      "Asistencia regular al gimnasio con rutina estructurada para mejorar fuerza, técnica y condición física, con disciplina y seguimiento.",
    proposito:
      "Pendiente por completar — describe tu motivación personal para mantener esta rutina.",
    evidencias: [],
    desafiosHabilidades:
      "Pendiente por completar — describe los desafíos que enfrentaste y las habilidades que desarrollaste.",
    reflexion:
      "Pendiente por completar — reflexiona sobre lo que aprendiste y cómo creciste.",
    loNumero: "LO4",
    loDemostracion:
      "Pendiente por completar — explica cómo demostraste perseverancia y compromiso en esta experiencia.",
    tags: ["disciplina", "salud", "perseverancia"],
    imagen: imgGimnasio,
  },
  {
    id: "podcast-dayana",
    fechaPeriodo: "8 de noviembre de 2025",
    titulo: "Podcast con la Dra. Dayana (Yogui) Herrera",
    tipo: "Creatividad",
    descripcion:
      "Fui host/entrevistador; grabación en la terraza de la casa de Juan José; equipo apoyó grabación y Nicolás editó; guié la conversación y estructuré preguntas sobre entrenamiento, nutrición y estilo de vida.",
    proposito:
      "Pendiente por completar — describe tu motivación personal para crear este podcast.",
    evidencias: [],
    desafiosHabilidades:
      "Pendiente por completar — describe los desafíos que enfrentaste y las habilidades que desarrollaste.",
    reflexion:
      "Pendiente por completar — reflexiona sobre lo que aprendiste y cómo creciste.",
    loNumero: "LO3",
    loDemostracion:
      "Pendiente por completar — explica cómo iniciaste y planificaste esta actividad.",
    tags: ["creatividad", "podcast", "planificación"],
    imagen: imgPodcast,
  },
  {
    id: "macroproyecto-colombia",
    fechaPeriodo: "22 de noviembre de 2025",
    titulo: "Macroproyecto: Made in Colombia",
    tipo: "Creatividad",
    descripcion:
      "Participé en la preparación del macroproyecto con enfoque en economía colombiana; realizamos una coreografía/presentación grupal y coordinamos vestuario y ensayos. Tema general: \"Colombia, tierra querida\".",
    proposito:
      "Pendiente por completar — describe tu motivación personal para participar en este proyecto.",
    evidencias: [],
    desafiosHabilidades:
      "Pendiente por completar — describe los desafíos que enfrentaste y las habilidades que desarrollaste.",
    reflexion:
      "Pendiente por completar — reflexiona sobre lo que aprendiste y cómo creciste.",
    loNumero: "LO5",
    loDemostracion:
      "Pendiente por completar — explica cómo demostraste habilidades de trabajo colaborativo.",
    tags: ["creatividad", "Colombia", "trabajo en equipo"],
    imagen: imgMacroproyecto,
  },
  {
    id: "prelanzamiento-fundamental",
    fechaPeriodo: "25 de noviembre de 2025 (6:00–7:00 p. m.)",
    titulo: "Pre-lanzamiento de Fundamental Academy",
    tipo: "Creatividad",
    descripcion:
      "Presentación en vivo de ~1 hora por YouTube; estructuré el contenido y dirigí la transmisión para comunicar la propuesta de la comunidad privada e interactuar con la audiencia.",
    proposito:
      "Pendiente por completar — describe tu motivación personal para crear esta comunidad.",
    evidencias: [],
    desafiosHabilidades:
      "Pendiente por completar — describe los desafíos que enfrentaste y las habilidades que desarrollaste.",
    reflexion:
      "Pendiente por completar — reflexiona sobre lo que aprendiste y cómo creciste.",
    loNumero: "LO3",
    loDemostracion:
      "Pendiente por completar — explica cómo iniciaste y planificaste esta actividad.",
    tags: ["creatividad", "emprendimiento", "YouTube"],
    imagen: imgFundamental,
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
