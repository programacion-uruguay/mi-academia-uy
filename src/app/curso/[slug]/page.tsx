'use client';

import { useState, Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { MOCK_COURSES, Lesson, Module } from '@/data/mockCourses';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  FileDown,
  Copy,
  Check,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  Award,
  MessageSquare,
  CreditCard,
  Printer,
  Type,
  ChevronDown,
  ChevronRight,
  PlayCircle,
  ClipboardCheck,
} from 'lucide-react';

type WorkspaceMode =
  | { type: 'lesson'; moduleId: string; lessonId: string }
  | { type: 'quiz'; moduleId: string }
  | { type: 'certificate' };

type LessonTab = 'resumen' | 'prompts' | 'foro';

function CourseClassroomContent() {
  const params = useParams();
  const slug = String(params?.slug || '');
  const course = MOCK_COURSES.find((c) => c.slug === slug) || MOCK_COURSES[0];

  const firstModule = course.modules[0];
  const firstLesson = firstModule.lessons[0];

  const [mode, setMode] = useState<WorkspaceMode>({
    type: 'lesson',
    moduleId: firstModule.id,
    lessonId: firstLesson.id,
  });
  const [lessonTab, setLessonTab] = useState<LessonTab>('resumen');
  const [largeText, setLargeText] = useState(false);
  const [expandedModules, setExpandedModules] = useState<string[]>(
    course.modules.map((m) => m.id)
  );
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(course.isFree);
  const [loadingPay, setLoadingPay] = useState(false);

  // Prompt copy state
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  // Forum state
  const [forumInput, setForumInput] = useState('');
  const [forumPosts, setForumPosts] = useState<
    Array<{ author: string; text: string; reply?: string }>
  >([
    {
      author: 'Carlos M. (52 años · Montevideo)',
      text: '¿Necesito pagar ChatGPT Plus para hacer los ejercicios de este módulo?',
      reply:
        'Docente: ¡Para nada, Carlos! Todos los ejercicios de este curso funcionan perfecto con la versión gratuita de ChatGPT o Claude.',
    },
  ]);

  // Certificate state
  const [studentName, setStudentName] = useState('María Eugenia Silva');

  // Flatten all activities for progress
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const totalQuizzes = course.modules.length;
  const totalActivities = totalLessons + totalQuizzes;
  const completedActivities = completedLessons.length + completedQuizzes.length;
  const progressPercent = Math.round((completedActivities / totalActivities) * 100);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptId(id);
      setTimeout(() => setCopiedPromptId(null), 2500);
    } catch {
      alert('No se pudo copiar automáticamente. Seleccioná el texto y usá Ctrl+C.');
    }
  };

  const findLessonAndModule = (
    moduleId: string,
    lessonId: string
  ): { mod: Module; lesson: Lesson } => {
    const mod = course.modules.find((m) => m.id === moduleId) || firstModule;
    const lesson = mod.lessons.find((l) => l.id === lessonId) || mod.lessons[0];
    return { mod, lesson };
  };

  const handleCompleteLessonAndNext = (mod: Module, lesson: Lesson) => {
    if (!completedLessons.includes(lesson.id)) {
      setCompletedLessons([...completedLessons, lesson.id]);
    }
    const currentIdx = mod.lessons.findIndex((l) => l.id === lesson.id);
    if (currentIdx < mod.lessons.length - 1) {
      const nextLesson = mod.lessons[currentIdx + 1];
      setMode({ type: 'lesson', moduleId: mod.id, lessonId: nextLesson.id });
      setLessonTab('resumen');
    } else {
      setMode({ type: 'quiz', moduleId: mod.id });
    }
  };

  const handlePassQuizAndNext = (mod: Module) => {
    if (!completedQuizzes.includes(mod.id)) {
      setCompletedQuizzes([...completedQuizzes, mod.id]);
    }
    const modIdx = course.modules.findIndex((m) => m.id === mod.id);
    if (modIdx < course.modules.length - 1) {
      const nextMod = course.modules[modIdx + 1];
      setMode({
        type: 'lesson',
        moduleId: nextMod.id,
        lessonId: nextMod.lessons[0].id,
      });
      setLessonTab('resumen');
    } else {
      setMode({ type: 'certificate' });
    }
  };

  const handleMercadoPago = async () => {
    setLoadingPay(true);
    try {
      const res = await fetch('/api/mercadopago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: course.title,
          priceUyu: course.priceUyu,
          slug: course.slug,
        }),
      });
      const data = await res.json();
      if (data.init_point) {
        window.location.href = data.init_point;
      } else {
        alert(
          'Modo demostración: Desbloqueamos todas las clases y cuestionarios de este curso para que pruebes el aula virtual completa.'
        );
        setIsUnlocked(true);
      }
    } catch {
      alert('Error al iniciar pago. Verificá tu configuración.');
    } finally {
      setLoadingPay(false);
    }
  };

  const handleAddForumPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forumInput.trim()) return;
    setForumPosts([
      ...forumPosts,
      {
        author: `${studentName} (Vos)`,
        text: forumInput.trim(),
        reply: 'Consulta enviada al docente. Te respondemos en menos de 24 hs hábiles.',
      },
    ]);
    setForumInput('');
  };

  const textScaleClass = largeText ? 'text-xl leading-relaxed' : 'text-lg leading-relaxed';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Barra superior del aula */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#1B3B6F] font-semibold text-base sm:text-lg hover:underline"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al catálogo
        </Link>

        <button
          onClick={() => setLargeText(!largeText)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-base transition cursor-pointer ${
            largeText
              ? 'bg-[#1B3B6F] text-white border-[#1B3B6F]'
              : 'bg-white text-[#182230] border-[#E6E1D8] hover:bg-[#F2EFE9]'
          }`}
          aria-pressed={largeText}
        >
          <Type className="w-4 h-4" />
          <span>{largeText ? 'Letra grande activada' : 'Agrandar letra (A+)'}</span>
        </button>
      </div>

      {/* Cabecera de progreso del curso */}
      <div className="no-print bg-white border border-[#E6E1D8] rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#1E6B52]">
              Aula Virtual · {course.level}
            </span>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230] mt-1">
              {course.title}
            </h1>
          </div>

          <div className="min-w-[240px]">
            <div className="flex justify-between text-sm font-semibold text-[#475569] mb-1.5">
              <span>Tu avance en el curso</span>
              <span className="text-[#182230]">
                {completedActivities} de {totalActivities} ({progressPercent}%)
              </span>
            </div>
            <div className="h-3 bg-[#F2EFE9] rounded-full overflow-hidden border border-[#E6E1D8]">
              <div
                className="h-full bg-[#1E6B52] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna izquierda: Mapa Moodle por Módulos */}
        <aside className="no-print lg:col-span-4 space-y-4">
          <div className="bg-white border border-[#E6E1D8] rounded-2xl p-5 shadow-sm">
            <h2 className="font-editorial text-xl font-bold text-[#182230] mb-4">
              Contenido por Módulos
            </h2>

            <div className="space-y-3">
              {course.modules.map((mod) => {
                const isExpanded = expandedModules.includes(mod.id);
                const quizDone = completedQuizzes.includes(mod.id);

                return (
                  <div
                    key={mod.id}
                    className="border border-[#E6E1D8] rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleModule(mod.id)}
                      className="w-full flex items-center justify-between gap-2 p-4 bg-[#F2EFE9]/70 hover:bg-[#F2EFE9] text-left transition cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#1B3B6F] block">
                          {mod.weekLabel}
                        </span>
                        <span className="font-semibold text-base text-[#182230]">
                          {mod.title}
                        </span>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-[#475569] shrink-0" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-[#475569] shrink-0" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="divide-y divide-[#F2EFE9] bg-white">
                        {mod.lessons.map((lesson) => {
                          const isActive =
                            mode.type === 'lesson' && mode.lessonId === lesson.id;
                          const isDone = completedLessons.includes(lesson.id);
                          const isAccessible = isUnlocked || Boolean(lesson.isPreview);

                          return (
                            <button
                              key={lesson.id}
                              onClick={() => {
                                setMode({
                                  type: 'lesson',
                                  moduleId: mod.id,
                                  lessonId: lesson.id,
                                });
                                setLessonTab('resumen');
                              }}
                              className={`w-full flex items-start gap-3 p-3.5 text-left transition cursor-pointer ${
                                isActive
                                  ? 'bg-[#EDF2F9] border-l-4 border-[#1B3B6F]'
                                  : 'hover:bg-[#FAF8F5]'
                              }`}
                            >
                              <span className="mt-0.5 shrink-0">
                                {isDone ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#1E6B52]" />
                                ) : isAccessible ? (
                                  <PlayCircle className="w-5 h-5 text-[#1B3B6F]" />
                                ) : (
                                  <Lock className="w-5 h-5 text-[#94A3B8]" />
                                )}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm sm:text-base font-medium text-[#182230] leading-snug">
                                  {lesson.order}. {lesson.title}
                                </p>
                                <div className="flex items-center gap-2 mt-1 text-xs text-[#475569]">
                                  <span>{lesson.duration}</span>
                                  {lesson.prompts.length > 0 && (
                                    <span className="text-[#B45309] font-semibold">
                                      · Incluye prompt
                                    </span>
                                  )}
                                  {!isUnlocked && lesson.isPreview && (
                                    <span className="text-[#1E6B52] font-semibold">
                                      · Gratis
                                    </span>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}

                        {/* Autoevaluación del módulo */}
                        <button
                          onClick={() => setMode({ type: 'quiz', moduleId: mod.id })}
                          className={`w-full flex items-center gap-3 p-3.5 text-left transition cursor-pointer ${
                            mode.type === 'quiz' && mode.moduleId === mod.id
                              ? 'bg-[#E6F4EF] border-l-4 border-[#1E6B52]'
                              : 'hover:bg-[#FAF8F5]'
                          }`}
                        >
                          {quizDone ? (
                            <CheckCircle2 className="w-5 h-5 text-[#1E6B52] shrink-0" />
                          ) : (
                            <ClipboardCheck className="w-5 h-5 text-[#B45309] shrink-0" />
                          )}
                          <div>
                            <p className="text-sm sm:text-base font-semibold text-[#182230]">
                              Autoevaluación del {mod.weekLabel}
                            </p>
                            <p className="text-xs text-[#475569]">
                              {mod.quiz.length} preguntas simples · Sin límite de tiempo
                            </p>
                          </div>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Acceso al Certificado */}
            <div className="mt-5 pt-5 border-t border-[#E6E1D8]">
              <button
                onClick={() => setMode({ type: 'certificate' })}
                className={`w-full flex items-center justify-between gap-3 p-4 rounded-xl border transition cursor-pointer ${
                  mode.type === 'certificate'
                    ? 'bg-[#1B3B6F] text-white border-[#1B3B6F]'
                    : 'bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#182230] border-[#E6E1D8]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Award
                    className={`w-6 h-6 ${
                      mode.type === 'certificate' ? 'text-white' : 'text-[#1E6B52]'
                    }`}
                  />
                  <div className="text-left">
                    <span className="font-bold text-base block">
                      Certificado de Finalización
                    </span>
                    <span
                      className={`text-xs block ${
                        mode.type === 'certificate'
                          ? 'text-white/80'
                          : 'text-[#475569]'
                      }`}
                    >
                      {progressPercent === 100
                        ? '¡Listo para descargar!'
                        : 'Ver vista previa / imprimir'}
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </aside>

        {/* Columna derecha: Espacio de trabajo */}
        <section className="lg:col-span-8 space-y-6">
          {mode.type === 'lesson' &&
            (() => {
              const { mod, lesson } = findLessonAndModule(
                mode.moduleId,
                mode.lessonId
              );
              const canWatch = isUnlocked || Boolean(lesson.isPreview);

              if (!canWatch) {
                return (
                  <div className="bg-white border border-[#E6E1D8] rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-sm">
                    <div className="w-16 h-16 rounded-2xl bg-[#EDF2F9] text-[#1B3B6F] flex items-center justify-center mx-auto">
                      <Lock className="w-8 h-8" />
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230]">
                      Esta clase pertenece al curso completo
                    </h2>
                    <p className="text-lg text-[#475569] max-w-xl mx-auto">
                      Desbloqueá todos los módulos, ejercicios prácticos con prompts, cuestionarios y certificado por un pago único de{' '}
                      <strong className="text-[#182230]">
                        $ {course.priceUyu.toLocaleString('es-UY')} UYU
                      </strong>
                      .
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-2">
                      <button
                        onClick={handleMercadoPago}
                        disabled={loadingPay}
                        className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-lg transition cursor-pointer disabled:opacity-60"
                      >
                        <CreditCard className="w-5 h-5" />
                        <span>
                          {loadingPay ? 'Conectando...' : 'Inscribirme con Mercado Pago'}
                        </span>
                      </button>
                      <Link
                        href="/empresas"
                        className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E1D8] text-[#182230] font-semibold text-lg transition"
                      >
                        ¿Sos empresa? Ver cupos
                      </Link>
                    </div>
                  </div>
                );
              }

              return (
                <>
                  {/* Video de la clase */}
                  <div className="aspect-video bg-[#182230] rounded-2xl overflow-hidden shadow-sm border border-[#E6E1D8]">
                    <iframe
                      src={lesson.videoUrl}
                      title={lesson.title}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>

                  {/* Tarjeta principal de la clase con pestañas estilo Moodle limpio */}
                  <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
                    <div>
                      <span className="text-sm font-bold uppercase tracking-wider text-[#1B3B6F]">
                        {mod.weekLabel} · Clase {lesson.order} ({lesson.duration})
                      </span>
                      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230] mt-1">
                        {lesson.title}
                      </h2>
                    </div>

                    {/* Pestañas */}
                    <div
                      className="flex flex-wrap gap-2 border-b border-[#E6E1D8] pb-4"
                      role="tablist"
                    >
                      <button
                        role="tab"
                        aria-selected={lessonTab === 'resumen'}
                        onClick={() => setLessonTab('resumen')}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-base transition cursor-pointer ${
                          lessonTab === 'resumen'
                            ? 'bg-[#1B3B6F] text-white'
                            : 'bg-[#F2EFE9] text-[#182230] hover:bg-[#E6E1D8]'
                        }`}
                      >
                        Explicación y Guía PDF
                      </button>
                      <button
                        role="tab"
                        aria-selected={lessonTab === 'prompts'}
                        onClick={() => setLessonTab('prompts')}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-base transition cursor-pointer ${
                          lessonTab === 'prompts'
                            ? 'bg-[#B45309] text-white'
                            : 'bg-[#F2EFE9] text-[#182230] hover:bg-[#E6E1D8]'
                        }`}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Práctica con IA ({lesson.prompts.length})</span>
                      </button>
                      <button
                        role="tab"
                        aria-selected={lessonTab === 'foro'}
                        onClick={() => setLessonTab('foro')}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-base transition cursor-pointer ${
                          lessonTab === 'foro'
                            ? 'bg-[#1E6B52] text-white'
                            : 'bg-[#F2EFE9] text-[#182230] hover:bg-[#E6E1D8]'
                        }`}
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Dudas al Docente</span>
                      </button>
                    </div>

                    {/* Contenido de Pestaña 1: Resumen y PDF */}
                    {lessonTab === 'resumen' && (
                      <div className="space-y-6">
                        <p className={`text-[#182230] ${textScaleClass}`}>
                          {lesson.summary}
                        </p>

                        <div className="bg-[#FAF8F5] border border-[#E6E1D8] rounded-xl p-5 space-y-3">
                          <h3 className="font-bold text-base uppercase tracking-wider text-[#1B3B6F]">
                            Ideas clave de esta clase
                          </h3>
                          <ul className="space-y-2.5">
                            {lesson.keyTakeaways.map((point, idx) => (
                              <li
                                key={idx}
                                className={`flex items-start gap-2.5 text-[#182230] ${textScaleClass}`}
                              >
                                <CheckCircle2 className="w-5 h-5 text-[#1E6B52] shrink-0 mt-1" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {lesson.pdfUrl && (
                          <a
                            href={lesson.pdfUrl}
                            className="inline-flex items-center gap-2.5 py-3.5 px-5 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E1D8] text-[#182230] font-semibold text-base border border-[#E6E1D8] transition"
                          >
                            <FileDown className="w-5 h-5 text-[#1B3B6F]" />
                            <span>Descargar Guía en PDF (letra grande para imprimir)</span>
                          </a>
                        )}
                      </div>
                    )}

                    {/* Contenido de Pestaña 2: Prompts Copiables */}
                    {lessonTab === 'prompts' && (
                      <div className="space-y-5">
                        <p className="text-[#475569] text-base">
                          Copiá el texto del recuadro, pegalo en ChatGPT o Claude y reemplazá lo que está entre{' '}
                          <strong className="text-[#182230]">[corchetes]</strong> con tu caso real.
                        </p>

                        {lesson.prompts.map((prompt) => {
                          const isCopied = copiedPromptId === prompt.id;
                          return (
                            <div
                              key={prompt.id}
                              className="bg-[#FAF8F5] border border-[#E6E1D8] rounded-2xl p-5 space-y-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                                    Recomendado en: {prompt.tool}
                                  </span>
                                  <h3 className="font-editorial text-xl font-bold text-[#182230]">
                                    {prompt.title}
                                  </h3>
                                </div>

                                <button
                                  onClick={() =>
                                    handleCopyPrompt(prompt.id, prompt.promptText)
                                  }
                                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-base transition cursor-pointer ${
                                    isCopied
                                      ? 'bg-[#1E6B52] text-white'
                                      : 'bg-[#1B3B6F] hover:bg-[#142D57] text-white'
                                  }`}
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-4 h-4" />
                                      <span>¡Copiado!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-4 h-4" />
                                      <span>Copiar prompt</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              <p className="text-sm sm:text-base text-[#475569]">
                                {prompt.context}
                              </p>

                              <pre
                                className={`whitespace-pre-wrap font-sans bg-white border border-[#E6E1D8] rounded-xl p-4 text-[#182230] ${textScaleClass}`}
                              >
                                {prompt.promptText}
                              </pre>

                              <div className="flex items-start gap-2.5 text-sm sm:text-base text-[#92400E] bg-[#FEF3C7]/60 border border-[#FDE68A] rounded-xl p-3.5">
                                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                                <span>
                                  <strong>Cuidado de privacidad:</strong> {prompt.safetyTip}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Contenido de Pestaña 3: Foro de Dudas */}
                    {lessonTab === 'foro' && (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          {forumPosts.map((post, idx) => (
                            <div
                              key={idx}
                              className="bg-[#FAF8F5] border border-[#E6E1D8] rounded-xl p-4 space-y-2"
                            >
                              <p className="text-sm font-bold text-[#1B3B6F]">
                                {post.author}
                              </p>
                              <p className="text-base text-[#182230]">{post.text}</p>
                              {post.reply && (
                                <p className="text-base text-[#1E6B52] bg-[#E6F4EF]/60 p-3 rounded-lg border border-[#1E6B52]/20">
                                  {post.reply}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>

                        <form onSubmit={handleAddForumPost} className="space-y-3">
                          <label className="block font-semibold text-base text-[#182230]">
                            ¿Te quedó alguna duda sobre esta clase? Preguntá sin compromiso:
                          </label>
                          <textarea
                            rows={3}
                            value={forumInput}
                            onChange={(e) => setForumInput(e.target.value)}
                            placeholder="Ej: ¿Cómo hago para guardar el resultado en Word?"
                            className="w-full p-4 rounded-xl border border-[#E6E1D8] bg-white text-base text-[#182230]"
                          />
                          <button
                            type="submit"
                            className="px-5 py-3 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-base transition cursor-pointer"
                          >
                            Enviar consulta al docente
                          </button>
                        </form>
                      </div>
                    )}

                    {/* Botón inferior de avance */}
                    <div className="pt-6 border-t border-[#E6E1D8] flex flex-wrap gap-4">
                      <button
                        onClick={() => handleCompleteLessonAndNext(mod, lesson)}
                        className="flex-1 min-w-[260px] py-4 px-6 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-lg transition cursor-pointer"
                      >
                        Marcar clase como vista y continuar →
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}

          {/* Modo Autoevaluación (Quiz del Módulo) */}
          {mode.type === 'quiz' &&
            (() => {
              const mod =
                course.modules.find((m) => m.id === mode.moduleId) || firstModule;
              const isSubmitted = Boolean(quizSubmitted[mod.id]);
              const correctCount = mod.quiz.filter(
                (q) => quizAnswers[q.id] === q.correctIndex
              ).length;

              return (
                <div className="bg-white border border-[#E6E1D8] rounded-3xl p-6 sm:p-10 space-y-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-sm font-bold uppercase tracking-wider text-[#B45309]">
                        Autoevaluación · {mod.weekLabel}
                      </span>
                      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230]">
                        Repaso rápido: {mod.title}
                      </h2>
                      <p className="text-[#475569] text-base mt-1">
                        No es un examen difícil ni tiene reloj: sirve para confirmar que las ideas principales quedaron claras.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {mod.quiz.map((q, qIdx) => {
                      const selected = quizAnswers[q.id];
                      return (
                        <div
                          key={q.id}
                          className="bg-[#FAF8F5] border border-[#E6E1D8] rounded-2xl p-5 space-y-3"
                        >
                          <p className={`font-bold text-[#182230] ${textScaleClass}`}>
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="space-y-2">
                            {q.options.map((opt, oIdx) => {
                              const isChosen = selected === oIdx;
                              const isRight = q.correctIndex === oIdx;
                              let borderClass = 'border-[#E6E1D8] bg-white';
                              if (isSubmitted) {
                                if (isRight) {
                                  borderClass =
                                    'border-[#1E6B52] bg-[#E6F4EF] text-[#182230]';
                                } else if (isChosen && !isRight) {
                                  borderClass =
                                    'border-red-400 bg-red-50 text-[#182230]';
                                }
                              } else if (isChosen) {
                                borderClass =
                                  'border-[#1B3B6F] bg-[#EDF2F9] text-[#182230]';
                              }

                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() =>
                                    setQuizAnswers({ ...quizAnswers, [q.id]: oIdx })
                                  }
                                  className={`w-full text-left p-4 rounded-xl border text-base font-medium transition cursor-pointer ${borderClass}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {isSubmitted && (
                            <p className="text-sm sm:text-base text-[#1E6B52] font-medium pt-1">
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E6E1D8]">
                    {!isSubmitted ? (
                      <button
                        onClick={() =>
                          setQuizSubmitted({ ...quizSubmitted, [mod.id]: true })
                        }
                        className="py-4 px-7 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-lg transition cursor-pointer"
                      >
                        Revisar mis respuestas
                      </button>
                    ) : (
                      <>
                        <p className="text-lg font-bold text-[#1E6B52]">
                          Resultado: {correctCount} de {mod.quiz.length} respuestas correctas.
                        </p>
                        <button
                          onClick={() => handlePassQuizAndNext(mod)}
                          className="py-4 px-7 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-lg transition cursor-pointer"
                        >
                          Completar módulo y seguir →
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })()}

          {/* Modo Certificado de Finalización */}
          {mode.type === 'certificate' && (
            <div className="space-y-6">
              <div className="no-print bg-white border border-[#E6E1D8] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex-1">
                  <label className="block font-semibold text-base text-[#182230] mb-1.5">
                    Nombre completo para el certificado:
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E6E1D8] text-lg text-[#182230]"
                  />
                </div>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-base transition cursor-pointer"
                >
                  <Printer className="w-5 h-5" />
                  <span>Imprimir o Guardar PDF</span>
                </button>
              </div>

              <div className="print-certificate bg-white border-4 border-[#1B3B6F] rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#EDF2F9] text-[#1B3B6F]">
                  <Award className="w-9 h-9" />
                </div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1E6B52]">
                  Academia +40 UY · Escuela Práctica de IA
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#182230]">
                  Certificado de Finalización
                </h2>
                <p className="text-lg text-[#475569]">Se otorga el presente certificado a</p>
                <p className="font-editorial text-3xl font-bold text-[#1B3B6F] border-b-2 border-[#E6E1D8] pb-3 max-w-md mx-auto">
                  {studentName || 'Estudiante'}
                </p>
                <p className="text-lg text-[#475569] max-w-xl mx-auto leading-relaxed">
                  Por haber completado satisfactoriamente los módulos prácticos y autoevaluaciones del programa{' '}
                  <strong className="text-[#182230]">{course.title}</strong> ({course.duration}).
                </p>
                <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[#475569] max-w-lg mx-auto border-t border-[#F2EFE9]">
                  <span>Montevideo, Uruguay · {new Date().getFullYear()}</span>
                  <span>Dirección Académica · Academia +40 UY</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function CourseClassroomPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 text-center text-lg text-[#475569]">
          Cargando aula virtual...
        </div>
      }
    >
      <CourseClassroomContent />
    </Suspense>
  );
}
