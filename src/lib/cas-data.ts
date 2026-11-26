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
import macroproyectoCensurado from "@/assets/experiencias/macroproyecto-colombia-censurado.png.asset.json";
const imgMacroproyecto = macroproyectoCensurado.url;
import imgFundamental from "@/assets/experiencias/prelanzamiento-fundamental.jpeg";
import imgNutricion from "@/assets/experiencias/certificacion-nutricion.jpeg";
import imgCaminatas from "@/assets/experiencias/caminatas-domingos.jpeg";
import imgWalkingpad from "@/assets/experiencias/walkingpad.jpeg";
import imgKickboxing from "@/assets/experiencias/kickboxing.jpeg";
import imgLazo from "@/assets/experiencias/saltar-lazo.jpeg";
import imgAssaultBike from "@/assets/experiencias/assault-bike.jpeg";
import imgSegundoLanzamiento from "@/assets/experiencias/segundo-lanzamiento-fundamental.jpeg";
import imgLlamadasPreguntas from "@/assets/experiencias/llamadas-preguntas-respuestas.jpeg";
import vidHandpan from "@/assets/experiencias/handpan-papa.mp4";
import imgNetworking from "@/assets/experiencias/networking-emprendedores.jpeg";
import vidPodcastGoro from "@/assets/experiencias/podcast-goro.mp4";
import vidGimnasioMiguelPablo from "@/assets/experiencias/gimnasio-miguel-pablo.mp4";
import imgPodcastMuscleNutrition from "@/assets/experiencias/podcast-muscle-nutrition.jpeg";
import imgAngelesElite from "@/assets/experiencias/video-angeles-elite.jpeg";

export const experienciasIniciales: Experiencia[] = [
  {
    id: "entrenamiento-gimnasio",
    fechaPeriodo: "Junio de 2023 – (continúa)",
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
    id: "caminatas-domingos",
    fechaPeriodo: "Diciembre de 2023 – (continúa)",
    titulo: "Caminatas con mi padre",
    tipo: "Actividad",
    descripcion:
      "Todos los domingos salgo a caminar con mi padre como un hábito que mantenemos desde diciembre de 2023. Recorremos senderos y zonas verdes cercanas, combinando ejercicio con tiempo de calidad familiar y contacto con la naturaleza.",
    proposito:
      "Quería crear un espacio semanal para despejar mi mente, mantenerme activo y fortalecer la relación con mi padre. Caminar en la naturaleza me ayuda a desconectarme de las pantallas y a reflexionar sobre mi semana.",
    evidencias: [imgCaminatas],
    desafiosHabilidades:
      "El principal desafío ha sido mantener la constancia durante más de dos años, incluso en semanas lluviosas o de mucha carga académica. Desarrollé disciplina para respetar este hábito y aprendí que la consistencia en las pequeñas acciones genera grandes resultados a largo plazo.",
    reflexion:
      "Estas caminatas me han enseñado que el bienestar no solo se construye en el gimnasio. Estar en la naturaleza con mi padre me da perspectiva, me calma y me recuerda la importancia de los vínculos familiares. Es uno de los hábitos que más valoro y que planeo mantener toda mi vida.",
    loNumero: "LO4",
    loDemostracion:
      "Demostré perseverancia al sostener este hábito de forma ininterrumpida durante más de dos años, adaptándome a diferentes condiciones climáticas y de agenda sin abandonar el compromiso semanal.",
    tags: ["naturaleza", "familia", "hábito", "bienestar"],
    imagen: imgCaminatas,
  },
  {
    id: "kickboxing",
    fechaPeriodo: "Junio de 2024 – (vacaciones escolares)",
    titulo: "Kickboxing en vacaciones",
    tipo: "Actividad",
    descripcion:
      "Practico kickboxing durante los periodos vacacionales (junio–agosto y diciembre–enero), aprovechando que tengo más tiempo para entrenar dos veces al día. Lo he hecho en cuatro periodos vacacionales consecutivos desde junio de 2024.",
    proposito:
      "Quería complementar mi entrenamiento de fuerza con un deporte de combate que me retara mental y físicamente. Las vacaciones me dan el tiempo necesario para dedicarme a esta disciplina con intensidad, y me permite explorar un tipo de entrenamiento completamente diferente al gimnasio.",
    evidencias: [imgKickboxing],
    desafiosHabilidades:
      "Aprender técnicas de golpeo y defensa desde cero fue un reto grande. Tuve que desarrollar coordinación, reflejos y resistencia cardiovascular a un nivel que el gimnasio solo no me daba. También aprendí a manejar la incomodidad física y mental de un entrenamiento de contacto.",
    reflexion:
      "El kickboxing me sacó de mi zona de confort. Enfrentar un saco de boxeo o un compañero de sparring requiere una mentalidad diferente: control, respeto y valentía. Me enseñó que la fuerza física sin control mental no sirve de nada, y que la disciplina se demuestra en todos los contextos.",
    loNumero: "LO2",
    loDemostracion:
      "Emprendí el desafío de aprender una disciplina deportiva completamente nueva, desarrollando habilidades de combate, coordinación y resistencia que no tenía antes, y mantuve la práctica de forma consistente en cada periodo vacacional.",
    tags: ["deporte", "disciplina", "combate", "vacaciones"],
    imagen: imgKickboxing,
  },
  {
    id: "saltar-lazo",
    fechaPeriodo: "Enero de 2025 – (continúa)",
    titulo: "Saltar lazo como cardio post-gimnasio",
    tipo: "Actividad",
    descripcion:
      "Incorporé el salto de lazo como uno de mis ejercicios cardiovasculares al final de mis rutinas de gimnasio. Lo intercalo con el assault bike y la caminata inclinada dependiendo del día, como parte de mi estrategia para mantener un buen nivel de condición cardiovascular.",
    proposito:
      "Necesitaba variar mis opciones de cardio para no caer en la monotonía y trabajar diferentes capacidades físicas. El lazo mejora la coordinación, la agilidad y la resistencia de una forma que otros cardios no ofrecen.",
    evidencias: [imgLazo],
    desafiosHabilidades:
      "Al principio no podía mantener un ritmo constante sin tropezarme. Tuve que practicar la coordinación entre manos y pies hasta lograr series largas sin interrupciones. Desarrollé mejor agilidad, timing y resistencia cardiovascular.",
    reflexion:
      "Saltar lazo me enseñó que las habilidades más simples en apariencia requieren práctica y paciencia. Ver mi progreso de no poder hacer 20 saltos seguidos a mantener series de varios minutos me recuerda que todo mejora con constancia y humildad.",
    loNumero: "LO1",
    loDemostracion:
      "Identifiqué que mi coordinación y agilidad eran áreas de crecimiento en comparación con mi fuerza. Al incorporar el lazo, trabajé específicamente en esas debilidades y las convertí en capacidades más desarrolladas.",
    tags: ["cardio", "coordinación", "gimnasio", "constancia"],
    imagen: imgLazo,
  },
  {
    id: "walkingpad",
    fechaPeriodo: "Febrero de 2025 – (continúa)",
    titulo: "WalkingPad: caminar mientras trabajo",
    tipo: "Actividad",
    descripcion:
      "Compré una caminadora compacta (WalkingPad) para poder caminar mientras trabajo en mi contenido, mi negocio o mis estudios. Mi objetivo diario es alcanzar entre 10.000 y 12.000 pasos, manteniéndome activo incluso durante jornadas de trabajo sedentario.",
    proposito:
      "Quería encontrar una forma de mantenerme activo durante las horas que paso frente al computador. Sabía que el sedentarismo afecta la salud y la concentración, así que busqué una solución que me permitiera moverme sin sacrificar productividad.",
    evidencias: [imgWalkingpad],
    desafiosHabilidades:
      "Al principio fue difícil concentrarme en tareas complejas mientras caminaba. Tuve que adaptar mi velocidad y aprender a gestionar mi atención en movimiento. Desarrollé mejor capacidad de multitarea y optimicé mis rutinas diarias para incluir más movimiento.",
    reflexion:
      "El WalkingPad me demostró que la salud y la productividad no son opuestas. Caminar mientras trabajo me mantiene más enfocado, con más energía y menos estrés. Es un cambio pequeño en mi entorno que tuvo un impacto grande en mi día a día.",
    loNumero: "LO2",
    loDemostracion:
      "Emprendí el desafío de integrar movimiento constante en mi rutina de trabajo, desarrollando nuevas habilidades de concentración en movimiento y gestión de tiempo para cumplir mi meta diaria de pasos sin reducir mi productividad.",
    tags: ["salud", "productividad", "hábito", "innovación"],
    imagen: imgWalkingpad,
  },
  {
    id: "certificacion-nutricion",
    fechaPeriodo: "Junio de 2025 – marzo de 2026",
    titulo: "Certificación en Nutrición Moderna 2.0",
    tipo: "Creatividad",
    descripcion:
      "Cursé la Certificación en Nutrición Moderna 2.0 del Dr. Guillermo Rodríguez Navarrete (Nutrillermo), un programa extenso que abarca alimentación, sueño, ritmos circadianos y hábitos de salud basados en evidencia científica.",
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
    fechaPeriodo: "Octubre de 2025",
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
    fechaPeriodo: "Octubre de 2025",
    titulo: "Participante del Comité Escolar de Convivencia",
    tipo: "Servicio",
    descripcion:
      "Asistí a reuniones, apoyé mediación de conflictos y colaboré con convivencia/coordinación para mejorar el ambiente escolar.",
    proposito:
      "Quería involucrarme en algo que tuviera un impacto real en la convivencia del colegio. Sentía que podía aportar desde mi capacidad de escuchar y mediar, y quería entender mejor cómo funcionan los procesos de resolución de conflictos a nivel institucional.",
    evidencias: [imgPresidente],
    desafiosHabilidades:
      "Tuve que aprender a ser imparcial en situaciones donde conocía a las personas involucradas. Desarrollé habilidades de mediación formal, toma de decisiones bajo presión y manejo de información confidencial. También mejoré mi capacidad de participar en reuniones de forma ordenada.",
    reflexion:
      "Esta experiencia me enseñó la importancia de la ética en el liderazgo. No siempre es fácil tomar la decisión correcta cuando hay presión social, pero aprendí que la justicia y la transparencia siempre deben ir primero. Me hizo más consciente de cómo mis acciones afectan a otros.",
    loNumero: "LO7",
    loDemostracion:
      "Reconocí que en la mediación de conflictos las decisiones deben basarse en principios éticos y no en preferencias personales. Consideré las consecuencias de cada acción y busqué siempre la solución más justa para todas las partes involucradas.",
    tags: ["liderazgo", "ética", "convivencia"],
    imagen: imgPresidente,
  },
  {
    id: "podcast-dayana",
    fechaPeriodo: "Noviembre de 2025",
    titulo: "Podcast con la Dra. Dayana Herrera (Dra. Yogui)",
    tipo: "Creatividad",
    descripcion:
      "Fui host/entrevistador; grabación en el patio de la casa de Juan José; equipo apoyó grabación y Nicolás editó; guié la conversación y estructuré preguntas sobre entrenamiento, nutrición y estilo de vida.",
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
    fechaPeriodo: "Noviembre de 2025",
    titulo: "Macroproyecto: Made in Colombia",
    tipo: "Creatividad",
    descripcion:
      "Participé en la preparación del macroproyecto con enfoque en economía colombiana; realizamos una coreografía/presentación grupal y coordinamos vestuario y ensayos. Tema general: \"Colombia, tierra querida\".",
    proposito:
      "Quería involucrarme activamente en un proyecto del colegio que me permitiera trabajar con otros compañeros hacia un objetivo común. Me interesaba explorar la identidad colombiana desde un enfoque creativo y aprender a coordinar una presentación grupal.",
    evidencias: [imgMacroproyecto],
    desafiosHabilidades:
      "Coordinar ensayos con un grupo grande fue complicado: no todos tenían el mismo nivel de compromiso. Desarrollé habilidades de organización, negociación de tiempos y motivación de equipo. También aprendí a adaptarme cuando las cosas no salían como se habían planeado.",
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
    fechaPeriodo: "Noviembre de 2025",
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
  {
    id: "llamadas-preguntas-respuestas",
    fechaPeriodo: "Noviembre de 2025 – (continúa)",
    titulo: "Llamadas de Preguntas y Respuestas en Fundamental Academy",
    tipo: "Servicio",
    descripcion:
      "Conduzco llamadas exclusivas de preguntas y respuestas todos los sábados para los miembros de Fundamental Academy. En estas sesiones, los miembros traen sus dudas específicas sobre hábitos, alimentación, sueño y ejercicio, y yo les respondo en directo con ejemplos prácticos, claridad y estrategias aplicables para que avancen con confianza.",
    proposito:
      "Quería crear un espacio de valor real donde pudiera ayudar a las personas de forma personalizada. No me gusta dar consejos genéricos; prefiero entender el caso específico de cada persona y darle una solución que pueda aplicar inmediatamente. Las llamadas me permiten conectar directamente con quienes confían en mi asesoramiento.",
    evidencias: [imgLlamadasPreguntas],
    desafiosHabilidades:
      "El mayor desafío fue aprender a responder en tiempo real sin preparación previa, manteniendo la claridad y la estructura. Tuve que desarrollar capacidad de escucha activa para entender el problema real que hay detrás de cada pregunta, y habilidad de síntesis para dar respuestas concretas en poco tiempo. También aprendí a manejar diferentes tipos de personalidades en un mismo espacio virtual.",
    reflexion:
      "Estas llamadas me han enseñado que el conocimiento solo tiene valor cuando se aplica al contexto de cada persona. No se trata de dar la información más completa, sino la más útil para ese momento específico. Me siento gratificado al ver cómo la comunidad avanza gracias a la claridad que les aporto, y eso me motiva a seguir mejorando mi capacidad de enseñar y comunicar.",
    loNumero: "LO5",
    loDemostracion:
      "Demostré habilidades de trabajo colaborativo al crear y mantener un espacio donde la comunidad aprende mutuamente. Reconocí los beneficios de trabajar con otros: las preguntas de un miembro enriquecen a todos los presentes, y la interacción grupal genera un ambiente de apoyo que no podría lograr en formato individual.",
    tags: ["servicio", "comunidad", "asesoría", "liderazgo"],
    imagen: imgLlamadasPreguntas,
  },
  {
    id: "segundo-lanzamiento-fundamental",
    fechaPeriodo: "Diciembre de 2025",
    titulo: "Segundo lanzamiento de Fundamental Academy",
    tipo: "Servicio",
    descripcion:
      "Organicé y ejecuté una dinámica de lista de espera para dar a las personas acceso anticipado y exclusivo a la comunidad privada de Fundamental Academy. Esta estrategia permitió generar expectativa, captar interesados comprometidos y posicionar el proyecto como un espacio de valor donde se ofrece asesoramiento y contenido premium a través de una suscripción.",
    proposito:
      "Quería validar que había demanda real para Fundamental Academy antes de abrirlo al público general. También buscaba crear un modelo sostenible donde pudiera ofrecer valor real sin depender de mi disponibilidad ilimitada de tiempo. Entendí que cobrar por un servicio no es egoísta; es una forma de garantizar compromiso mutuo y poder entregar contenido de mayor calidad.",
    evidencias: [imgSegundoLanzamiento],
    desafiosHabilidades:
      "El mayor desafío fue diseñar una oferta que sintiera justa tanto para mí como para los interesados: suficientemente accesible para generar inscripciones, pero lo suficientemente valiosa para justificar el precio. Desarrollé habilidades de marketing básico, comunicación de valor y gestión de expectativas. También aprendí a comunicar el propósito del proyecto sin sonar comercial en exceso.",
    reflexion:
      "Esta experiencia me enseñó que el servicio genuino requiere sostenibilidad económica. No puedo ayudar a todos gratis todo el tiempo, porque eso agota mi capacidad de crear valor. Al cobrar una suscripción, no solo obtengo recursos para mejorar el proyecto, sino que filtro a las personas realmente comprometidas con su crecimiento. Aprendí que la ética del emprendimiento está en cumplir lo prometido y entregar siempre más valor del que cuesta la inversión.",
    loNumero: "LO2",
    loDemostracion:
      "Emprendí el desafío de transformar Fundamental Academy de una idea a un servicio concreto con estructura de membresía. Desarrollé nuevas habilidades de marketing, estrategia de lanzamiento, comunicación comercial con ética, y gestión de expectativas de clientes potenciales.",
    tags: ["servicio", "emprendimiento", "marketing", "comunidad"],
    imagen: imgSegundoLanzamiento,
  },
  {
    id: "assault-bike",
    fechaPeriodo: "Enero de 2026 – (continúa)",
    titulo: "Assault Bike: cardio de alta intensidad",
    tipo: "Actividad",
    descripcion:
      "Utilizo el assault bike (bicicleta de aire) como uno de mis ejercicios cardiovasculares al final de mis sesiones de gimnasio. Lo intercalo con el salto de lazo y la caminata inclinada para mantener variedad y trabajar diferentes sistemas energéticos.",
    proposito:
      "Quería incluir un cardio de alta intensidad que me permitiera mejorar mi capacidad cardiovascular en poco tiempo. El assault bike es uno de los ejercicios más exigentes y me ayuda a desarrollar resistencia mental además de física.",
    evidencias: [imgAssaultBike],
    desafiosHabilidades:
      "El assault bike es extremadamente demandante: los primeros intentos fueron agotadores y me costaba completar intervalos cortos. Tuve que desarrollar tolerancia al esfuerzo máximo, control de la respiración y la mentalidad de empujar más allá de la incomodidad.",
    reflexion:
      "El assault bike me enseñó que el crecimiento real ocurre cuando estás incómodo. Cada sesión es una batalla mental tanto como física. Me ha hecho más resiliente y me ha demostrado que puedo soportar más de lo que creo, una lección que aplico fuera del gimnasio también.",
    loNumero: "LO4",
    loDemostracion:
      "Mostré perseverancia al mantener el uso del assault bike como parte de mi rutina a pesar de ser el ejercicio que más me cuesta. No evité la incomodidad sino que la busqué como herramienta de crecimiento constante.",
    tags: ["cardio", "intensidad", "resiliencia", "gimnasio"],
    imagen: imgAssaultBike,
  },
  {
    id: "handpan-papa",
    fechaPeriodo: "Enero de 2026",
    titulo: "Clase de handpan con mi padre",
    tipo: "Actividad",
    descripcion:
      "En enero de 2026 tomé una clase introductoria de handpan junto a mi padre. Fue la primera vez que los dos tocamos este instrumento de percusión. La tomamos con un profesor que nos guio en los fundamentos y nos enseñó a identificar el sonido de cada nota. La experiencia nos gustó tanto que compramos un handpan un mes después.",
    proposito:
      "Quería encontrar una actividad que me sacara del ciclo de gimnasio y trabajo, y que pudiera compartir con mi padre en un contexto completamente distinto a nuestras caminatas dominicales. La música siempre me llamó la atención pero nunca la había explorado en serio. El handpan me pareció un instrumento que exige calma, atención y sensibilidad, tres cosas que quería practicar más.",
    evidencias: [vidHandpan],
    desafiosHabilidades:
      "Coordinar el movimiento de las manos en un instrumento que nunca había tocado fue el primer obstáculo real. La percusión requiere precisión, tempo y escucha activa; las primeras notas salían mal y mantener el ritmo costaba. Aprendí a ser paciente con el proceso de aprendizaje y a disfrutar los momentos de descubrimiento sin presionarme por dominar el instrumento rápido.",
    reflexion:
      "Tocar handpan con mi padre fue una experiencia distinta a todo lo que tenía en mi portafolio. Me di cuenta de que necesito actividades que no tengan un objetivo de rendimiento: solo estar presente, escuchar y disfrutar. Eso también es crecimiento. Me llevé la lección de que reconocer una debilidad, en este caso mi poca exploración del mundo artístico y musical, y decidir trabajarla, es un acto de madurez.",
    loNumero: "LO1",
    loDemostracion:
      "Identifiqué que mi vida giraba casi completamente en torno al rendimiento físico y la productividad, y que el lado artístico era un área donde podía crecer. La clase de handpan fue una respuesta directa a esa brecha.",
    tags: ["música", "familia", "bienestar", "crecimiento personal"],
    imagen: vidHandpan,
  },
  {
    id: "networking-emprendedores",
    fechaPeriodo: "Fines de enero de 2026",
    titulo: "Networking con emprendedores digitales",
    tipo: "Creatividad",
    descripcion:
      "A finales de enero de 2026 asistí a un asado al que me invitó un miembro de mi equipo. El encuentro reunió a emprendedores digitales que hacen e-commerce, trading y creación de contenido, todos generando ingresos en línea. Fue un espacio informal donde cada uno compartió sus experiencias, estrategias y aprendizajes construyendo negocios en el entorno digital.",
    proposito:
      "Quería rodearme de personas que estuvieran construyendo algo en el mundo digital, no solo consumiéndolo. Llevo tiempo desarrollando Fundamental Academy y necesitaba conocer de primera mano cómo otros jóvenes están generando impacto y sostenibilidad económica desde sus computadores. Buscaba perspectivas distintas a las mías para ampliar mi forma de pensar sobre el emprendimiento.",
    evidencias: [imgNetworking],
    desafiosHabilidades:
      "El principal reto fue desenvolverme en un espacio donde la mayoría tenía más experiencia y edad que yo. Tuve que aprender a aportar valor desde lo que sí sé, sin fingir más experiencia de la que tengo. Practiqué escucha activa, formulé preguntas útiles y logré establecer conexiones genuinas con personas del nicho.",
    reflexion:
      "Esta reunión me confirmó que el emprendimiento digital no es una moda; es una forma real de generar impacto en el mundo. Conocer personas con modelos de negocio distintos, e-commerce, trading, contenido, me hizo ver que todos enfrentamos preguntas similares sobre consistencia, monetización y propósito. Salí con la cabeza llena de ideas y con la convicción de que construir algo propio en el entorno digital tiene una relevancia que va mucho más allá de lo individual.",
    loNumero: "LO6",
    loDemostracion:
      "El emprendimiento digital representa un cambio económico y social de alcance global: millones de personas están construyendo medios de vida y comunidades en línea, redefiniendo el trabajo y la creación de valor. Participar activamente en ese ecosistema y reflexionar sobre su impacto me mostró que mi proyecto no es solo personal, sino parte de un fenómeno que está cambiando la forma en que las personas aprenden, se organizan y generan bienestar.",
    tags: ["emprendimiento", "digital", "networking", "economía global"],
    imagen: imgNetworking,
  },
  {
    id: "podcast-goro",
    fechaPeriodo: "Marzo de 2026",
    titulo: "Podcast Reprograma tu Cuerpo – episodio con Goro",
    tipo: "Creatividad",
    descripcion:
      "En marzo de 2026 grabé el primer episodio oficial de mi podcast 'Reprograma tu Cuerpo' con Goro, un creador de contenido especializado en nutrición, entrenamiento, sueño y optimización hormonal enfocado en emprendedores. Fui host del episodio, preparé las preguntas y conduje la conversación en un estudio de grabación con iluminación y equipo de audio profesional.",
    proposito:
      "Quería lanzar el podcast con un invitado que tuviera credibilidad en el nicho de salud y que aportara una perspectiva distinta a la mía. Goro y yo trabajamos el mismo tema pero con enfoques y audiencias diferentes: él se dirige a emprendedores adultos y yo a jóvenes. Esa diferencia hacía la conversación más interesante y me obligaba a aprender a entrevistar a alguien con más experiencia que yo.",
    evidencias: [vidPodcastGoro],
    desafiosHabilidades:
      "El mayor reto fue mantener el hilo de la conversación sin interrumpir el flujo natural del invitado, equilibrando las preguntas preparadas con la escucha activa. Tuve que adaptarme en tiempo real cuando la conversación tomaba giros inesperados y redirigirla sin que se notara. Mejoré mis habilidades de conducción de entrevistas, coordinación de producción y creación colaborativa de contenido.",
    reflexion:
      "Trabajar con Goro me enseñó que los mejores episodios de podcast no se improvisan ni se siguen al pie de la letra: están en el punto intermedio entre preparación y apertura. Entrevistar a alguien con más trayectoria que yo requiere humildad intelectual, no inseguridad. Hay que saber cuándo ceder el espacio y cuándo retomarlo. El episodio quedó con alto valor para la audiencia y me motivó a seguir produciendo con esa calidad.",
    loNumero: "LO5",
    loDemostracion:
      "Colaboré con Goro reconociendo desde el principio que era una creación compartida: su conocimiento y mi estructura. Tuve que adaptar mi rol de host para que la conversación funcionara para los dos, identificar cuándo la dinámica favorecía al episodio y cuándo yo necesitaba retomar el control, y confiar en el equipo técnico para que la producción estuviera a la altura del contenido.",
    tags: ["podcast", "colaboración", "salud", "contenido"],
    imagen: vidPodcastGoro,
  },
  {
    id: "gimnasio-miguel-pablo",
    fechaPeriodo: "Marzo de 2026",
    titulo: "Sesión de gimnasio con Miguel Ángel y Pablo",
    tipo: "Actividad",
    descripcion:
      "En marzo de 2026 entrené en el gimnasio con Miguel Ángel López y Pablo Andrés Cabanillas. Pablo nos invitó y compartimos una sesión de alta intensidad donde nos exigimos mutuamente más de lo habitual. Fue una sesión de fuerza y cardio en la que la dinámica de grupo elevó el nivel de esfuerzo de los tres.",
    proposito:
      "Llevar años entrenando solo tiene sus límites. Quería experimentar lo que significa entrenar con personas de nivel similar, donde la presencia del otro actúa como motivación real. Pablo y Miguel tienen un compromiso serio con el entrenamiento, así que sabía que esa sesión iba a ser diferente a las habituales.",
    evidencias: [vidGimnasioMiguelPablo],
    desafiosHabilidades:
      "Mantener el ritmo de una sesión diseñada para tres personas con distintas capacidades exigió adaptación constante. Tuve que esforzarme más de lo que haría en solitario para no bajar el nivel del grupo. Aprendí que la presión positiva de entrenar acompañado puede llevar el rendimiento a un punto que cuesta alcanzar solo.",
    reflexion:
      "Esa sesión me mostró algo que sé en teoría pero pocas veces experimento en la práctica: el entorno importa tanto como la disciplina individual. Entrenar con Miguel y Pablo no fue solo una sesión más; fue una demostración de que el compromiso con el entrenamiento también se sostiene en comunidad. Salí con más energía de la que entré, que es la señal de que algo estuvo bien.",
    loNumero: "LO4",
    loDemostracion:
      "Mantuve mi compromiso con el entrenamiento de fuerza llevando tres años de práctica constante, y en esta sesión llevé ese compromiso a un nivel más exigente al entrenar con personas que me retaron a rendir por encima de mis límites habituales.",
    tags: ["gimnasio", "equipo", "intensidad", "compromiso"],
    imagen: vidGimnasioMiguelPablo,
  },
  {
    id: "podcast-muscle-nutrition",
    fechaPeriodo: "Marzo de 2026",
    titulo: "Podcast Reprograma tu Cuerpo – episodio con Muscle Nutrition",
    tipo: "Creatividad",
    descripcion:
      "En marzo de 2026 grabé el segundo episodio de 'Reprograma tu Cuerpo' con la pareja de nutricionistas conocida como Muscle Nutrition, creadores de contenido sobre nutrición deportiva y optimización muscular. Usamos el estudio de un cliente de un miembro de mi equipo, equipado con iluminación profesional, micrófonos y dos ángulos de cámara. Conduje la entrevista como host, explorando su enfoque sobre alimentación, composición corporal y hábitos de salud.",
    proposito:
      "Quería seguir construyendo el podcast con invitados que tuvieran expertise real y audiencia establecida. Muscle Nutrition trabaja con consultas de nutrición y con creación de contenido en redes al mismo tiempo, así que la conversación prometía ser técnica y práctica. También quería usar mi formación en nutrición para hacer preguntas más informadas y profundas de lo que haría sin esa base.",
    evidencias: [imgPodcastMuscleNutrition],
    desafiosHabilidades:
      "Entrevistar a dos personas al mismo tiempo es técnicamente más complejo que una conversación uno a uno: hay que gestionar los turnos, evitar interrupciones y asegurarse de que ambos tengan espacio para desarrollar sus respuestas. Aprendí a manejar dinámicas de conversación en grupo, a usar mi conocimiento en nutrición para formular preguntas más específicas, y a coordinar una producción en un estudio que no era propio.",
    reflexion:
      "Este episodio me hizo notar el avance desde el podcast con Dayana Herrera. Mi seguridad al conducir la entrevista mejoró, las preguntas fueron más técnicas y la conversación fue más fluida. Ver ese progreso me confirmó que el podcast es un formato que me funciona y que vale la pena seguir desarrollando con consistencia y más ambición.",
    loNumero: "LO2",
    loDemostracion:
      "Emprendí el reto de producir un podcast con dos invitados simultáneos en un formato de estudio profesional. Desarrollé nuevas habilidades de gestión conversacional, aplicación de conocimiento técnico en nutrición durante una entrevista en vivo, y coordinación de producción en un espacio compartido con un equipo externo.",
    tags: ["podcast", "nutrición", "producción", "salud"],
    imagen: imgPodcastMuscleNutrition,
  },
  {
    id: "video-angeles-elite",
    fechaPeriodo: "Abril de 2026",
    titulo: "Video promocional para Ángeles Elite",
    tipo: "Servicio",
    descripcion:
      "En abril de 2026 participé en la grabación de un video corto promocional para Ángeles Elite, el gimnasio donde entreno desde hace años. El video buscaba promover el nuevo plan estudiantil del gimnasio. Un equipo de producción filmó el contenido; yo aparecí como cliente real recomendando el espacio. Lo hice de manera voluntaria, sin compensación económica.",
    proposito:
      "Ángeles Elite es el mejor gimnasio en el que he entrenado y sentí que tenía sentido devolverles algo de lo que me han dado. El plan estudiantil me pareció una iniciativa que vale la pena apoyar porque facilita el acceso al entrenamiento a personas jóvenes que de otro modo no podrían costear una membresía. Quería que mi recomendación fuera genuina, no publicitaria.",
    evidencias: [imgAngelesElite],
    desafiosHabilidades:
      "El reto fue comunicar de forma natural y auténtica frente a una cámara en un contexto que no controlaba del todo, sin guion rígido y con el equipo del gimnasio dirigiendo la producción. Tuve que adaptarme a sus indicaciones y mantener la autenticidad del mensaje sin sonar ensayado.",
    reflexion:
      "Hacer este video me hizo pensar en la diferencia entre promocionar algo por dinero y hacerlo porque lo crees de verdad. Elegir apoyar a Ángeles Elite gratis, cuando tengo experiencia en contenido y podría cobrar por ese tipo de apariciones, fue una decisión consciente. Aprendí que el servicio genuino se siente distinto al obligatorio, y que a veces la forma más honesta de agradecer es con tiempo y presencia.",
    loNumero: "LO7",
    loDemostracion:
      "Consideré las implicaciones éticas de prestar mi imagen y tiempo a un negocio: me aseguré de recomendar algo en lo que realmente creo, de no exagerar los beneficios y de que mi participación fuera completamente voluntaria. Distinguí entre servicio auténtico y endoso vacío, y elegí actuar desde la integridad.",
    tags: ["servicio", "comunidad", "gimnasio", "autenticidad"],
    imagen: imgAngelesElite,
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
