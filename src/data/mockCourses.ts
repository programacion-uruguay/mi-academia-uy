export interface PromptExercise {
  id: string;
  title: string;
  tool: 'ChatGPT' | 'Claude' | 'Copilot' | 'Cualquier IA';
  context: string;
  promptText: string;
  safetyTip: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  order: number;
  duration: string;
  videoUrl: string;
  summary: string;
  keyTakeaways: string[];
  pdfUrl?: string;
  isPreview?: boolean;
  prompts: PromptExercise[];
}

export interface Module {
  id: string;
  weekLabel: string;
  title: string;
  objective: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  audience: 'personas' | 'empresas' | 'ambos';
  isFree: boolean;
  priceUyu: number;
  duration: string;
  level: string;
  toolsUsed: string[];
  modules: Module[];
}

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    slug: 'primeros-pasos-ia-trabajo',
    title: 'Primeros pasos con IA en tu trabajo diario',
    subtitle: 'Curso inicial gratuito para perder el miedo y empezar hoy mismo',
    description:
      'Entendé qué es la Inteligencia Artificial en español claro, cómo pedirle ayuda para redactar correos, resumir textos largos y evitar los errores más comunes.',
    audience: 'ambos',
    isFree: true,
    priceUyu: 0,
    duration: '3 módulos · 2 horas',
    level: 'Inicial · Desde cero',
    toolsUsed: ['ChatGPT', 'Claude'],
    modules: [
      {
        id: 'm1-1',
        weekLabel: 'Módulo 1',
        title: 'Perder el miedo: tu nuevo asistente de oficina',
        objective: 'Comprender cómo funciona una IA conversacional y hacer tus primeros pedidos claros.',
        lessons: [
          {
            id: '1-1-1',
            title: 'Bienvenida: qué es la IA (y qué NO es) sin palabras técnicas',
            order: 1,
            duration: '6 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'La Inteligencia Artificial no viene a reemplazarte: funciona como un asistente muy rápido que lee y redacta borradores. En esta clase vemos cómo entrar desde tu computadora o celular y cómo funciona esta aula virtual.',
            keyTakeaways: [
              'No necesitás saber programación ni inglés para usar herramientas de IA.',
              'La IA propone borradores: vos siempre tenés la decisión final y el criterio profesional.',
              'Cuanto más claro le explicás el contexto, mejor responde.',
            ],
            pdfUrl: '#guia-modulo-1',
            isPreview: true,
            prompts: [
              {
                id: 'p-1-1',
                title: 'Tu primer pedido bien estructurado',
                tool: 'Cualquier IA',
                context: 'Ideal para probar por primera vez cómo la IA adapta el tono según lo que necesitás.',
                promptText:
                  'Actuá como un asistente administrativo cordial en Uruguay. Necesito explicarle a un cliente llamado [Nombre] que su trámite está demorado 48 horas por un control interno, pero que ya estamos trabajando en ello. Redactá un correo breve, claro y respetuoso.',
                safetyTip: 'Nunca incluyas números de cédula, contraseñas ni datos bancarios reales en tus pruebas.',
              },
            ],
          },
          {
            id: '1-1-2',
            title: 'La fórmula de los 4 pasos para pedirle cosas a la IA',
            order: 2,
            duration: '9 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Dejá de escribir frases sueltas como en Google. Aprendé la regla simple de Rol + Contexto + Tarea + Formato para obtener respuestas útiles al primer intento.',
            keyTakeaways: [
              'Rol: quién querés que sea (ej. "sos un asesor contable").',
              'Contexto: para quién es y qué situación tenés.',
              'Formato: si querés una lista, un correo corto o una tabla.',
            ],
            pdfUrl: '#guia-formula-4-pasos',
            isPreview: true,
            prompts: [
              {
                id: 'p-1-2',
                title: 'Resumir un documento o reglamento largo',
                tool: 'Claude',
                context: 'Cuando te mandan un PDF o texto largo y necesitás entender lo importante en 1 minuto.',
                promptText:
                  'Leé el siguiente texto y resumilo en 5 puntos claros con lenguaje sencillo. Al final, indicame si hay alguna fecha límite o acción obligatoria que deba tener en cuenta:\n\n[Pegá acá el texto]',
                safetyTip: 'Si el documento es confidencial de tu empresa, borrá primero nombres de clientes o montos sensibles.',
              },
            ],
          },
        ],
        quiz: [
          {
            id: 'q1-1',
            question: '¿Cuál es la mejor forma de escribirle a ChatGPT o Claude?',
            options: [
              'Como en Google, poniendo solo 2 o 3 palabras sueltas.',
              'Explicándole el contexto, qué rol querés que cumpla y en qué formato necesitás la respuesta.',
              'Usando comandos en inglés o código de programación.',
            ],
            correctIndex: 1,
            explanation:
              '¡Exacto! A diferencia de un buscador tradicional, la IA trabaja mucho mejor cuando le das contexto claro en español natural.',
          },
          {
            id: 'q1-2',
            question: '¿Qué dato NO deberías pegar nunca en una IA gratuita pública?',
            options: [
              'El borrador de un correo general de bienvenida.',
              'Cédulas de identidad, contraseñas, datos médicos o balances confidenciales de clientes.',
              'Una lista de temas para organizar una reunión.',
            ],
            correctIndex: 1,
            explanation:
              'Correcto. La privacidad siempre es prioridad: anonimizá nombres y datos sensibles antes de consultar.',
          },
        ],
      },
      {
        id: 'm1-2',
        weekLabel: 'Módulo 2',
        title: 'Correos, mensajes y textos sin bloqueos',
        objective: 'Ahorrar tiempo redactando comunicaciones laborales y comerciales con tono humano.',
        lessons: [
          {
            id: '1-2-1',
            title: 'Responder mensajes difíciles con calma y profesionalismo',
            order: 3,
            duration: '10 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Aprendé a usar la IA para bajar el tono de un reclamo, redactar respuestas firmes pero amables, y adaptar un mismo mensaje para WhatsApp o correo formal.',
            keyTakeaways: [
              'Podés pedirle 3 versiones: una formal, una cercana y una bien breve para WhatsApp.',
              'Pedile siempre que revise ortografía y claridad antes de enviar.',
            ],
            pdfUrl: '#guia-correos',
            isPreview: true,
            prompts: [
              {
                id: 'p-1-3',
                title: 'Responder un reclamo con empatía y firmeza',
                tool: 'ChatGPT',
                context: 'Útil cuando recibís un mensaje molesto y querés responder de forma profesional sin perder tiempo.',
                promptText:
                  'Un cliente me escribió molesto por [motivo del reclamo]. Quiero responderle con calma, reconociendo su molestia sin prometer cosas que no puedo cumplir, y ofrecerle [solución posible]. Escribí una respuesta amable y profesional de máximo 2 párrafos.',
                safetyTip: 'Leé siempre el borrador en voz alta antes de enviarlo para asegurarte de que suena como vos.',
              },
            ],
          },
        ],
        quiz: [
          {
            id: 'q2-1',
            question: 'Si la primera respuesta de la IA suena demasiado robótica o muy larga, ¿qué conviene hacer?',
            options: [
              'Cerrar la página y hacerlo todo a mano.',
              'Pedirle en el mismo chat: "Hacelo más corto y con un tono más cercano y natural".',
              'Empezar una cuenta nueva.',
            ],
            correctIndex: 1,
            explanation:
              '¡Así es! Podés conversar y corregirle el tono todas las veces que necesites hasta que quede a tu gusto.',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    slug: 'ia-practica-oficina-40',
    title: 'IA Práctica para Profesionales +40: Oficina y Productividad',
    subtitle: 'Dominá correos, Excel, resúmenes de reuniones y presentaciones sin complicaciones',
    description:
      'Diseñado para administrativos, contadores, docentes, mandos medios y profesionales independientes que quieren ahorrar 5 horas por semana en tareas de oficina.',
    audience: 'personas',
    isFree: false,
    priceUyu: 1890,
    duration: '3 módulos · 12 clases + Guías PDF',
    level: 'Práctico · Paso a paso',
    toolsUsed: ['ChatGPT', 'Claude', 'Excel + IA'],
    modules: [
      {
        id: 'm2-1',
        weekLabel: 'Módulo 1',
        title: 'Tu escritorio organizado: documentos y reuniones',
        objective: 'Transformar audios, notas desordenadas y actas en resúmenes ejecutivos listos para compartir.',
        lessons: [
          {
            id: '2-1-1',
            title: 'Clase abierta: Cómo convertir notas sueltas en una minuta profesional',
            order: 1,
            duration: '8 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Mirá esta clase gratuita de muestra. Vas a ver cómo pasar apuntes desordenados de una reunión a un acta clara con responsables y fechas límite en 30 segundos.',
            keyTakeaways: [
              'No hace falta escribir prolijo durante la reunión: la IA ordena tus apuntes después.',
              'Podés extraer automáticamente una tabla de "Quién hace qué y para cuándo".',
            ],
            pdfUrl: '#guia-minutas',
            isPreview: true,
            prompts: [
              {
                id: 'p-2-1',
                title: 'Convertir apuntes en acta de reunión',
                tool: 'ChatGPT',
                context: 'Después de una reunión por Zoom o presencial con notas rápidas.',
                promptText:
                  'A partir de estas notas desordenadas de una reunión, armá una minuta clara con: 1) Temas tratados, 2) Decisiones tomadas, 3) Lista de tareas pendientes indicando responsable y fecha si se menciona.\n\nNotas:\n[Pegá tus apuntes acá]',
                safetyTip: 'Revisá los nombres propios y fechas antes de reenviar el acta al equipo.',
              },
            ],
          },
          {
            id: '2-1-2',
            title: 'Excel sin dolor: fórmulas, limpieza de listas y análisis simple',
            order: 2,
            duration: '14 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              '¿Te trabás con BUSCARV o tablas dinámicas? Aprendé a explicarle a la IA qué tenés en tus columnas para que te dé la fórmula exacta para copiar y pegar en Excel o Google Sheets.',
            keyTakeaways: [
              'Describí tus columnas (ej. "Columna A tiene fechas, Columna B montos").',
              'Pedile la fórmula lista para Excel en español (con punto y coma si tu Excel está en español).',
            ],
            pdfUrl: '#guia-excel-ia',
            isPreview: false,
            prompts: [
              {
                id: 'p-2-2',
                title: 'Pedir una fórmula exacta para Excel en español',
                tool: 'Claude',
                context: 'Cuando necesitás sumar, cruzar datos o encontrar duplicados en una planilla.',
                promptText:
                  'Tengo una planilla de Excel en español. En la columna A tengo nombres de clientes y en la columna C los montos facturados. Necesito una fórmula para sumar solo los montos mayores a 10.000 pesos. Explicame paso a paso dónde pegarla.',
                safetyTip: 'Aclarale siempre si tu Excel usa punto y coma (;) o coma (,) según tu configuración.',
              },
            ],
          },
        ],
        quiz: [
          {
            id: 'q2-m1-1',
            question: 'Al pedirle una fórmula de Excel a la IA, ¿qué detalle conviene aclarar?',
            options: [
              'La marca de tu monitor.',
              'Qué contiene cada columna y si usás Excel en español.',
              'El precio de la licencia de Microsoft.',
            ],
            correctIndex: 1,
            explanation:
              'Exacto: al indicarle las columnas exactas y el idioma de tu Excel, evitás errores de sintaxis.',
          },
        ],
      },
      {
        id: 'm2-2',
        weekLabel: 'Módulo 2',
        title: 'Informes, presupuestos y presentaciones claras',
        objective: 'Estructurar propuestas comerciales e informes sin quedarte mirando la hoja en blanco.',
        lessons: [
          {
            id: '2-2-1',
            title: 'Armar el guion de una presentación o informe en 5 minutos',
            order: 3,
            duration: '11 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Aprendé a pedirle a la IA la estructura diapositiva por diapositiva para presentar un proyecto ante tu gerencia o clientes.',
            keyTakeaways: [
              'Primero pedí el índice o esquema, y recién después el texto de cada punto.',
              'Menos texto por diapositiva = presentaciones mucho más claras.',
            ],
            pdfUrl: '#guia-presentaciones',
            isPreview: false,
            prompts: [
              {
                id: 'p-2-3',
                title: 'Esquema de presentación ejecutiva',
                tool: 'Claude',
                context: 'Para preparar una charla o reunión de directorio.',
                promptText:
                  'Necesito armar una presentación de 6 diapositivas para explicar [tema] a [público, ej: gerencia]. Para cada diapositiva dame: Título claro, 3 puntos breves y una idea de qué gráfico o imagen mostrar.',
                safetyTip: 'Verificá siempre cualquier cifra o estadística que agregues a tus láminas.',
              },
            ],
          },
        ],
        quiz: [
          {
            id: 'q2-m2-1',
            question: '¿Por qué conviene pedir primero el esquema de un informe largo?',
            options: [
              'Porque permite corregir el enfoque antes de que la IA escriba páginas innecesarias.',
              'Porque la IA no sabe escribir más de 3 líneas seguidas.',
              'Porque es obligatorio en Uruguay.',
            ],
            correctIndex: 0,
            explanation:
              '¡Muy bien! Validar la estructura primero te ahorra tiempo y te da un resultado mucho más sólido.',
          },
        ],
      },
    ],
  },
  {
    id: '3',
    slug: 'ia-pymes-atencion-ventas',
    title: 'IA para PyMEs: Atención al Cliente, Presupuestos y Ventas',
    subtitle: 'Respondé más rápido, ordená tu catálogo y profesionalizá tu negocio local',
    description:
      'Pensado para dueños de comercios, estudios profesionales y PyMEs que quieren atender mejor por WhatsApp, armar presupuestos en minutos y vender sin contratar agencias.',
    audience: 'ambos',
    isFree: false,
    priceUyu: 2490,
    duration: '3 módulos · 10 clases + Plantillas',
    level: 'Aplicado a Negocios',
    toolsUsed: ['ChatGPT', 'WhatsApp Business', 'Claude'],
    modules: [
      {
        id: 'm3-1',
        weekLabel: 'Módulo 1',
        title: 'Atención al cliente ágil por WhatsApp y correo',
        objective: 'Crear un banco de respuestas rápidas y cálidas para las consultas de todos los días.',
        lessons: [
          {
            id: '3-1-1',
            title: 'Clase abierta: Tu manual de respuestas rápidas con IA',
            order: 1,
            duration: '9 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Mirá cómo generar en 10 minutos todas las respuestas frecuentes de tu negocio (horarios, envíos, formas de pago en Uruguay, garantías) listas para guardar en WhatsApp Business.',
            keyTakeaways: [
              'Un cliente que recibe respuesta clara en 2 minutos compra mucho más.',
              'Mantené siempre tu sello personal: cercanía y respeto.',
            ],
            pdfUrl: '#guia-whatsapp-ia',
            isPreview: true,
            prompts: [
              {
                id: 'p-3-1',
                title: 'Crear 5 respuestas rápidas para WhatsApp Business',
                tool: 'ChatGPT',
                context: 'Para no tipear lo mismo 20 veces al día desde el celular.',
                promptText:
                  'Tengo un negocio de [rubro, ej: venta de repuestos / estudio contable] en Uruguay. Creá 5 mensajes cortos y cordiales para guardar como respuestas rápidas en WhatsApp Business sobre: 1) Horarios y ubicación, 2) Formas de pago (Mercado Pago, transferencia, tarjetas), 3) Demora de envío, 4) Solicitud de datos para factura con RUT, 5) Agradecimiento post-compra.',
                safetyTip: 'Adaptá los horarios y medios de pago reales antes de guardarlos en tu teléfono.',
              },
            ],
          },
          {
            id: '3-1-2',
            title: 'Propuestas comerciales y presupuestos en 3 minutos',
            order: 2,
            duration: '12 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Dejá de perder ventas por demorar en mandar un presupuesto. Aprendé a generar propuestas claras que destacan el valor de tu servicio.',
            keyTakeaways: [
              'Incluí siempre alcance, plazos, inversión y próximos pasos.',
              'La IA te ayuda a redactar beneficios claros en lugar de listas frías.',
            ],
            pdfUrl: '#guia-presupuestos',
            isPreview: false,
            prompts: [
              {
                id: 'p-3-2',
                title: 'Redactar un presupuesto profesional',
                tool: 'Claude',
                context: 'Cuando un cliente te pide cotización formal por correo o WhatsApp.',
                promptText:
                  'Ayudame a redactar una propuesta comercial breve y clara para un cliente que pidió presupuesto por [servicio/producto]. Incluí: qué abarca el servicio, plazo de entrega estimado de [X días], inversión total de [$ UYU], validez de la oferta y un cierre invitando a confirmar por esta vía.',
                safetyTip: 'Revisá siempre los precios y condiciones fiscales (IVA incluido o más IVA) antes de enviar.',
              },
            ],
          },
        ],
        quiz: [
          {
            id: 'q3-m1-1',
            question: '¿Qué ventaja tiene combinar IA con las respuestas rápidas de WhatsApp Business?',
            options: [
              'Respondés más rápido con mensajes prolijos y sin errores, manteniendo tu tono humano.',
              'No tenés que atender nunca más a ningún cliente.',
              'Te cobra menos comisión por venta.',
            ],
            correctIndex: 0,
            explanation:
              '¡Correcto! Ganás velocidad y prolijidad en lo repetitivo, para dedicarle más tiempo a las consultas importantes.',
          },
        ],
      },
    ],
  },
  {
    id: '4',
    slug: 'programa-corporativo-ia-equipos',
    title: 'Programa Corporativo: Capacitación en IA para Equipos',
    subtitle: 'Formación guiada para empleados +40 con seguimiento de RRHH y casos reales de tu empresa',
    description:
      'Programa diseñado para empresas uruguayas que quieren adoptar Inteligencia Artificial de forma segura, práctica y sin frustración en equipos administrativos, comerciales y gerenciales.',
    audience: 'empresas',
    isFree: false,
    priceUyu: 14900,
    duration: '4 semanas · Cupos para equipos',
    level: 'Corporativo · B2B',
    toolsUsed: ['ChatGPT', 'Copilot', 'Claude', 'Políticas de Privacidad'],
    modules: [
      {
        id: 'm4-1',
        weekLabel: 'Semana 1',
        title: 'Nivelación amigable y uso seguro en la empresa',
        objective: 'Que todo el equipo pierda el miedo y conozca las reglas de confidencialidad corporativa.',
        lessons: [
          {
            id: '4-1-1',
            title: 'Clase abierta para Gerencia y RRHH: Cómo adoptar IA sin resistencia',
            order: 1,
            duration: '10 min',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            summary:
              'Por qué fallan las capacitaciones técnicas tradicionales en equipos con experiencia y cómo nuestro método paso a paso logra adopción real desde la primera semana.',
            keyTakeaways: [
              'Empezar por problemas reales del puesto de trabajo, no por teoría abstracta.',
              'Establecer un semáforo claro de datos: qué se puede compartir y qué está prohibido.',
            ],
            pdfUrl: '#guia-politica-ia-empresa',
            isPreview: true,
            prompts: [
              {
                id: 'p-4-1',
                title: 'Diagnóstico rápido de tareas repetitivas en el área',
                tool: 'Copilot',
                context: 'Ejercicio inicial para que cada colaborador identifique dónde ahorrar tiempo.',
                promptText:
                  'Trabajo en el área de [Administración / Ventas / Logística] de una empresa. Mis 3 tareas más repetitivas de la semana son: 1) [tarea], 2) [tarea], 3) [tarea]. Sugerime cómo podría usar un asistente de IA para ahorrar tiempo en cada una sin exponer datos confidenciales.',
                safetyTip: 'Cada empresa define su herramienta autorizada (ej. Copilot corporativo o ChatGPT Team).',
              },
            ],
          },
        ],
        quiz: [
          {
            id: 'q4-m1-1',
            question: '¿Cuál es el primer paso recomendado antes de usar IA en una empresa?',
            options: [
              'Definir qué información es confidencial y qué tareas repetitivas queremos agilizar primero.',
              'Subir toda la base de datos de clientes a una cuenta gratuita.',
              'Comprar computadoras nuevas para toda la oficina.',
            ],
            correctIndex: 0,
            explanation:
              '¡Exacto! Seguridad de la información y foco en tareas concretas del día a día son la base del éxito.',
          },
        ],
      },
    ],
  },
];
