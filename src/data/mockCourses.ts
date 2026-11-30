export interface Lesson {
  id: string;
  title: string;
  order: number;
  duration: string;
  videoUrl: string;
  summary: string;
  pdfUrl?: string;
  isPreview?: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  isFree: boolean;
  priceUyu: number;
  duration: string;
  level: string;
  lessons: Lesson[];
}

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    slug: 'celular-sin-miedo',
    title: 'Usá tu celular y trámites online sin miedo',
    description:
      'Aprendé paso a paso a usar WhatsApp, videollamadas, trámites del Estado (Usuario gub.uy) y seguridad básica para evitar estafas.',
    isFree: true,
    priceUyu: 0,
    duration: '4 clases cortas',
    level: 'Inicial - Desde cero',
    lessons: [
      {
        id: '1-1',
        title: 'Bienvenida: cómo usar esta plataforma en 2 minutos',
        order: 1,
        duration: '3 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'En esta primera clase te mostramos cómo agrandar la pantalla, pausar el video y descargar tus guías en PDF para leer tranquilo.',
        pdfUrl: '#',
        isPreview: true,
      },
      {
        id: '1-2',
        title: 'Cómo identificar mensajes falsos y estafas en WhatsApp',
        order: 2,
        duration: '9 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Reglas simples y prácticas para reconocer links sospechosos, llamadas falsas de bancos y proteger tu cuenta.',
        pdfUrl: '#',
        isPreview: true,
      },
      {
        id: '1-3',
        title: 'Trámites diarios: agenda médica y Usuario gub.uy',
        order: 3,
        duration: '11 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Te guiamos pantalla por pantalla para que puedas hacer gestiones desde tu casa sin hacer filas.',
        pdfUrl: '#',
        isPreview: true,
      },
    ],
  },
  {
    id: '2',
    slug: 'finanzas-personales-uy',
    title: 'Finanzas personales y banca digital en Uruguay',
    description:
      'Dominá eBROU, tarjetas de débito, pagos sin efectivo, ahorro en Unidades Indexadas (UI) y organización de tu presupuesto mensual.',
    isFree: false,
    priceUyu: 1490,
    duration: '6 clases + Guías PDF',
    level: 'Práctico',
    lessons: [
      {
        id: '2-1',
        title: 'Clase de muestra gratis: Cómo ordenar tus gastos en 15 minutos',
        order: 1,
        duration: '8 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Mirá esta clase abierta para conocer nuestra forma de enseñar antes de inscribirte al curso completo.',
        pdfUrl: '#',
        isPreview: true,
      },
      {
        id: '2-2',
        title: 'Uso seguro de banca web y transferencias bancarias',
        order: 2,
        duration: '12 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Cómo transferir dinero entre bancos uruguayos, pagar facturas de UTE/OSE/Antel y guardar comprobantes.',
        pdfUrl: '#',
        isPreview: false,
      },
      {
        id: '2-3',
        title: 'Ahorro simple en Uruguay: Pesos, Dólares y UI',
        order: 3,
        duration: '10 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Explicado en español claro y sin tecnicismos: qué conviene según tus objetivos y tu plazo.',
        pdfUrl: '#',
        isPreview: false,
      },
    ],
  },
  {
    id: '3',
    slug: 'emprender-despues-de-los-40',
    title: 'Emprender y vender tus servicios por internet',
    description:
      'Transformá tu experiencia laboral en un emprendimiento rentable usando WhatsApp Business, redes sociales simples y cobros locales.',
    isFree: false,
    priceUyu: 2290,
    duration: '8 clases + Plantillas',
    level: 'Intermedio',
    lessons: [
      {
        id: '3-1',
        title: 'Clase de muestra gratis: Tu experiencia es tu mayor ventaja',
        order: 1,
        duration: '7 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Cómo definir qué servicio o producto ofrecer y a quién vendérselo en el mercado uruguayo.',
        pdfUrl: '#',
        isPreview: true,
      },
      {
        id: '3-2',
        title: 'Configurá WhatsApp Business con catálogo profesional',
        order: 2,
        duration: '12 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary:
          'Respuestas rápidas, horarios de atención y cómo enviar links de cobro por Mercado Pago.',
        pdfUrl: '#',
        isPreview: false,
      },
    ],
  },
];
