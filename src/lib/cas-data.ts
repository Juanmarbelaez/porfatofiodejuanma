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
  nombre: "Juan Martín Arbeláez",
  grado: "10°B",
  colegio: "Colegio Freinet",
  intereses: [
    "Salud, nutrición y hábitos",
    "Entrenamiento de fuerza y rendimiento físico",
    "Psicología del comportamiento (disciplina, motivación, identidad)",
    "Creación de contenido (video, guiones, podcast)",
    "Emprendimiento y construcción de comunidad",
    "Liderazgo estudiantil y convivencia escolar",
  ],
  habilidades: [
    "Comunicación clara y persuasiva (hablar, explicar, enseñar)",
    "Liderazgo y representación de grupo",
    "Mediación, escucha activa y manejo de conflictos",
    "Trabajo en equipo y coordinación de roles",
    "Disciplina y constancia (rutinas, hábitos, entrenamiento)",
    "Creación de contenido: estructura de ideas, entrevistas, presencia en cámara",
    "Organización básica de proyectos (planear, ejecutar y mejorar)",
  ],
  planes: [
    "Seguir construyendo Fundamental Academy y proyectos de contenido con propósito",
    "Mejorar mi nivel de comunicación en vivo y en formato podcast",
    "Mantener constancia en el gimnasio como parte de mi salud y autocontrol",
    "Participar en actividades del colegio donde pueda aportar liderazgo y convivencia",
    "Completar mi portafolio CAS con evidencias claras y reflexiones honestas",
  ],
  objetivosCAS: [
    "Fortalecer mi liderazgo con ética y responsabilidad, aprendiendo a mediar conflictos y representar a otros de forma justa.",
    "Desarrollar habilidades de comunicación y planificación en proyectos creativos (podcasts, directos y presentaciones) con mejor estructura y seguridad.",
    "Sostener constancia y disciplina en mi actividad física y hábitos, demostrando compromiso real a lo largo del año.",
  ],
  enfoquePersonal:
    "Quiero que mi CAS refleje quién soy de verdad: un estudiante que lidera, entrena y crea contenido con intención. Mi enfoque es equilibrar Creatividad, Actividad y Servicio a través de experiencias reales como liderazgo escolar, proyectos del colegio, creación de contenido educativo (podcast y directos) y constancia en el gimnasio. Mi meta es crecer en disciplina, comunicación y toma de decisiones responsables, y dejar evidencias claras de mi proceso y aprendizaje.",
  metasCrecimiento: [
    "Mejorar mi organización y gestión del tiempo para planear y ejecutar actividades sin improvisar tanto.",
    "Ser más preciso y calmado al tomar decisiones en situaciones de convivencia o conflicto.",
    "Subir mi nivel de comunicación: mejor claridad, más fluidez y menos nervios en escenarios en vivo.",
  ],
};

import imgRepresentante from "@/assets/experiencias/representante-curso.jpeg";
import imgPresidente from "@/assets/experiencias/presidente-comite.jpeg";
import imgGimnasio from "@/assets/experiencias/entrenamiento-gimnasio.jpeg";
import imgPodcast from "@/assets/experiencias/podcast-dayana.jpeg";
import imgMacroproyecto from "@/assets/experiencias/macroproyecto-colombia.png";
import imgFundamental from "@/assets/experiencias/prelanzamiento-fundamental.jpeg";
import imgNutricion from "@/assets/experiencias/certificacion-nutricion.jpeg";
import imgCaminatas from "@/assets/experiencias/caminatas-domingos.jpeg";
import imgWalkingpad from "@/assets/experiencias/walkingpad.jpeg";
import imgKickboxing from "@/assets/experiencias/kickboxing.jpeg";
import imgLazo from "@/assets/experiencias/saltar-lazo.jpeg";
import imgAssaultBike from "@/assets/experiencias/assault-bike.jpeg";

export const experienciasIniciales: Experiencia[] = [
  {
    id: "certificacion-nutricion",
    fechaPeriodo: "1 de septiembre de 2025 – 13 de marzo de 2026",
    titulo: "Certificación en Nutrición Moderna 2.0",
    tipo: "Creatividad",
    descripcion:
      "Cursé la Certificación en Nutrición Moderna 2.0 del Dr. Guillermo Rodríguez Navarrete (Nutri Guillermo), un programa extenso que abarca alimentación, sueño, ritmos circadianos, suplementación y hábitos de salud basados en evidencia científica.",
    proposito:
      "Quería profundizar mi conocimiento en nutrición más allá de lo superficial. Como alguien que entrena y busca optimizar su rendimiento y salud, sentí la necesidad de formarme con un profesional serio para tomar decisiones informadas sobre mi alimentación y poder compartir ese conocimiento con otros.",
    evidencias: [imgNutricion],
    desafiosHabilidades:
      "El reto fue mantener el ritmo de estudio durante meses, compaginando las lecciones con el colegio y mis otras actividades. Desarrollé habilidades de autogestión del aprendizaje, pensamiento crítico para evaluar información nutricional y capacidad de síntesis para aplicar conceptos complejos a mi día a día.",
    reflexion:
      "Esta certificación cambió completamente mi forma de ver la nutrición. Aprendí que muchas creencias populares sobre alimentación no tienen respaldo científico y que la salud real se construye con hábitos sostenibles, no con dietas extremas. Me siento más seguro para tomar decisiones sobre mi alimentación y para orientar a personas cercanas con información real.",
    loNumero: "LO2",
    loDemostracion:
      "Emprendí el desafío de formarme en un área nueva fuera del ámbito escolar, completando más de 270 lecciones de contenido especializado. Desarrollé nuevas habilidades de análisis nutricional, comprensión de procesos biológicos y aplicación práctica de conocimientos en mi rutina diaria.",
    tags: ["nutrición", "salud", "formación", "autodidacta"],
    imagen: imgNutricion,
  },
  {
    id: "representante-curso",
    fechaPeriodo: "23 de octubre de 2025 (año escolar 2025–2026)",
    titulo: "Representante del curso (Décimo B)",
    tipo: "Servicio",
    descripcion:
      "Actué como enlace entre estudiantes y docentes; comuniqué información, coordiné actividades y apoyé la convivencia del grupo.",
    proposito:
      "Quería asumir un rol donde pudiera servir a mis compañeros de forma directa. Me interesaba demostrarme a mí mismo que podía representar a un grupo con responsabilidad, escuchar sus necesidades y comunicarlas de manera clara a los profesores y coordinadores.",
    evidencias: [imgRepresentante],
    desafiosHabilidades:
      "El mayor desafío fue aprender a manejar opiniones distintas dentro del grupo sin tomar partido. Desarrollé habilidades de escucha activa, mediación y comunicación asertiva. También aprendí a organizar mi tiempo para cumplir con las responsabilidades del cargo sin descuidar lo académico.",
    reflexion:
      "Ser representante me mostró que liderar no es imponer, sino escuchar y actuar. Aprendí que la confianza del grupo se gana con consistencia y transparencia. Me di cuenta de que tengo facilidad para comunicar, pero que necesito mejorar en no tomar las cosas de forma personal cuando hay desacuerdos.",
    loNumero: "LO1",
    loDemostracion:
      "Identifiqué que mi fortaleza es la comunicación directa y mi capacidad de conectar con las personas, pero también reconocí que necesito trabajar en mi paciencia y en no reaccionar impulsivamente ante situaciones de tensión en el grupo.",
    tags: ["liderazgo", "servicio", "comunicación"],
    imagen: imgRepresentante,
  },
  {
    id: "presidente-comite",
    fechaPeriodo: "23 de octubre de 2025",
    titulo: "Presidente del Comité Escolar de Convivencia",
    tipo: "Servicio",
    descripcion:
      "Lideré reuniones, apoyé mediación de conflictos y colaboré con convivencia/coordinación para mejorar el ambiente escolar.",
    proposito:
      "Quería involucrarme en algo que tuviera un impacto real en la convivencia del colegio. Sentía que podía aportar desde mi capacidad de escuchar y mediar, y quería entender mejor cómo funcionan los procesos de resolución de conflictos a nivel institucional.",
    evidencias: [imgPresidente],
    desafiosHabilidades:
      "Tuve que aprender a ser imparcial en situaciones donde conocía a las personas involucradas. Desarrollé habilidades de mediación formal, toma de decisiones bajo presión y manejo de información confidencial. También mejoré mi capacidad de dirigir reuniones de forma ordenada.",
    reflexion:
      "Esta experiencia me enseñó la importancia de la ética en el liderazgo. No siempre es fácil tomar la decisión correcta cuando hay presión social, pero aprendí que la justicia y la transparencia siempre deben ir primero. Me hizo más consciente de cómo mis acciones afectan a otros.",
    loNumero: "LO7",
    loDemostracion:
      "Reconocí que en la mediación de conflictos las decisiones deben basarse en principios éticos y no en preferencias personales. Consideré las consecuencias de cada acción y busqué siempre la solución más justa para todas las partes involucradas.",
    tags: ["liderazgo", "ética", "convivencia"],
    imagen: imgPresidente,
  },
  {
    id: "entrenamiento-gimnasio",
    fechaPeriodo: "3 de junio de 2023 – (continúa)",
    titulo: "Entrenamiento constante en el gimnasio",
    tipo: "Actividad",
    descripcion:
      "Asistencia regular al gimnasio con rutina estructurada para mejorar fuerza, técnica y condición física, con disciplina y seguimiento.",
    proposito:
      "El gimnasio es para mí mucho más que ejercicio: es donde practico disciplina, constancia y autocontrol. Quería demostrar que soy capaz de mantener un compromiso a largo plazo y usar el entrenamiento como herramienta de crecimiento personal.",
    evidencias: [imgGimnasio],
    desafiosHabilidades:
      "Los mayores desafíos fueron mantener la constancia en semanas de exámenes o cuando no tenía motivación. Aprendí a seguir una rutina estructurada, a escuchar mi cuerpo, a corregir técnica y a entender la importancia de la nutrición y el descanso como parte del proceso.",
    reflexion:
      "Más de dos años entrenando me han enseñado que los resultados llegan con paciencia y consistencia, no con intensidad esporádica. El gimnasio me ha dado una mentalidad más fuerte que aplico en otras áreas de mi vida: si puedo ser disciplinado aquí, puedo serlo en cualquier cosa.",
    loNumero: "LO4",
    loDemostracion:
      "Demostré perseverancia al mantener mi rutina de entrenamiento durante más de dos años de forma ininterrumpida, adaptándome a cambios de horario, periodos académicos intensos y momentos de baja motivación sin abandonar el compromiso.",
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
      "Quería crear contenido con valor real, no solo entretenimiento. Me propuse entrevistar a alguien con conocimiento profesional en un tema que me apasiona para aprender, practicar mis habilidades de comunicación y compartir ese conocimiento con una audiencia.",
    evidencias: [imgPodcast],
    desafiosHabilidades:
      "El reto principal fue estructurar las preguntas de forma que la conversación fluyera naturalmente sin perder profundidad. También tuve que coordinar al equipo de grabación, manejar los tiempos y mantener la calma frente a la cámara. Mejoré mi capacidad de planificación y conducción de entrevistas.",
    reflexion:
      "Hacer este podcast me confirmó que me gusta comunicar y que tengo potencial para crear contenido educativo. Aprendí que la preparación previa es clave: mientras más investigo y planifico, más natural sale la conversación. También entendí que trabajar en equipo multiplica la calidad del resultado.",
    loNumero: "LO3",
    loDemostracion:
      "Inicié el proyecto desde cero: contacté a la invitada, definí los temas, redacté el guion de preguntas, coordiné la logística de grabación con mi equipo y dirigí la entrevista de principio a fin.",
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
      "Quería involucrarme activamente en un proyecto del colegio que me permitiera trabajar con otros compañeros hacia un objetivo común. Me interesaba explorar la identidad colombiana desde un enfoque creativo y aprender a coordinar una presentación grupal.",
    evidencias: [imgMacroproyecto],
    desafiosHabilidades:
      "Coordinar ensayos con un grupo grande fue complicado: no todos tenían la misma disponibilidad ni el mismo nivel de compromiso. Desarrollé habilidades de organización, negociación de tiempos y motivación de equipo. También aprendí a adaptarme cuando las cosas no salían como se habían planeado.",
    reflexion:
      "Esta experiencia me recordó que los mejores resultados se logran cuando cada persona aporta desde sus fortalezas. Aprendí a confiar en los demás y a soltar el control cuando era necesario. La presentación final fue el reflejo de un trabajo colectivo que requirió paciencia y comunicación constante.",
    loNumero: "LO5",
    loDemostracion:
      "Trabajé de forma colaborativa con mi grupo, asumiendo tareas de coordinación y apoyando a otros en sus roles. Reconocí que el éxito de la presentación dependía de la integración de las habilidades de todos y no solo de las mías.",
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
      "Fundamental Academy es un proyecto personal que quiero construir con propósito. Este pre-lanzamiento era la oportunidad de presentar mi visión al público, practicar comunicación en vivo y validar si la propuesta conectaba con la audiencia.",
    evidencias: [imgFundamental],
    desafiosHabilidades:
      "El mayor reto fue mantener la fluidez y seguridad durante una hora en vivo sin guion rígido. Tuve que improvisar respuestas a preguntas del chat y manejar la presión de estar transmitiendo en tiempo real. Mejoré mi capacidad de hablar en público, estructurar ideas sobre la marcha y conectar con una audiencia digital.",
    reflexion:
      "Este directo me enseñó que la preparación te da confianza, pero la práctica te da soltura. Aunque estuve nervioso al inicio, logré encontrar mi ritmo y entregar el mensaje con claridad. Me motiva seguir mejorando y hacer más transmisiones con mayor estructura y calidad.",
    loNumero: "LO3",
    loDemostracion:
      "Planifiqué toda la transmisión desde la estructura del contenido hasta la logística técnica. Inicié el proyecto, definí los puntos clave, preparé el material visual y ejecuté la presentación en vivo de principio a fin.",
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
