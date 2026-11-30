'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { MOCK_COURSES } from '@/data/mockCourses';
import { CheckCircle2, Lock, FileDown, ArrowLeft, CreditCard, MessageCircle } from 'lucide-react';

export default function CourseClassroomPage() {
  const params = useParams();
  const slug = String(params?.slug || '');
  const course = MOCK_COURSES.find((c) => c.slug === slug) || MOCK_COURSES[0];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(course.isFree);
  const [loadingPay, setLoadingPay] = useState(false);

  const currentLesson = course.lessons[currentIndex];
  const canWatchCurrent = isUnlocked || Boolean(currentLesson.isPreview);

  const handleCompleteAndNext = () => {
    if (!completedIds.includes(currentLesson.id)) {
      setCompletedIds([...completedIds, currentLesson.id]);
    }
    if (currentIndex < course.lessons.length - 1) {
      setCurrentIndex(currentIndex + 1);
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
          'Modo prueba: Configurá MP_ACCESS_TOKEN en .env.local para redirigir a Mercado Pago real. Por ahora desbloqueamos el curso para que pruebes el aula.'
        );
        setIsUnlocked(true);
      }
    } catch {
      alert('Error al iniciar pago. Verificá tu configuración.');
    } finally {
      setLoadingPay(false);
    }
  };

  const progressPercent = Math.round((completedIds.length / course.lessons.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-blue-800 font-bold text-lg mb-6 hover:underline"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver al catálogo de cursos
      </Link>

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{course.title}</h1>
        <div className="flex items-center gap-4 text-slate-700">
          <span>Progreso: <strong>{progressPercent}%</strong></span>
          <div className="flex-1 max-w-xs h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Columna izquierda 70%: Video + Texto */}
        <div className="lg:col-span-8 space-y-6">
          {canWatchCurrent ? (
            <>
              <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-md border-2 border-slate-200">
                <iframe
                  src={currentLesson.videoUrl}
                  title={currentLesson.title}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>

              <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
                <h2 className="text-2xl font-bold text-slate-900">
                  Clase {currentLesson.order}: {currentLesson.title}
                </h2>
                <p className="text-lg text-slate-700 leading-relaxed">{currentLesson.summary}</p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    onClick={handleCompleteAndNext}
                    className="flex-1 min-w-[240px] py-4 px-6 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-lg transition cursor-pointer"
                  >
                    Marcar clase como vista y continuar
                  </button>

                  {currentLesson.pdfUrl && (
                    <a
                      href={currentLesson.pdfUrl}
                      className="flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-lg border-2 border-slate-300 transition"
                    >
                      <FileDown className="w-5 h-5" />
                      Descargar guía PDF
                    </a>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-sm">
              <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center mx-auto">
                <Lock className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Esta clase es parte del curso completo
              </h2>
              <p className="text-lg text-slate-700 max-w-xl mx-auto">
                Desbloqueá todas las clases y guías descargables con un único pago de{' '}
                <strong>$ {course.priceUyu.toLocaleString('es-UY')} UYU</strong>. Acceso para siempre.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <button
                  onClick={handleMercadoPago}
                  disabled={loadingPay}
                  className="flex items-center justify-center gap-2 py-4 px-7 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-lg transition cursor-pointer disabled:opacity-60"
                >
                  <CreditCard className="w-5 h-5" />
                  {loadingPay
                    ? 'Preparando pago...'
                    : 'Pagar con Mercado Pago (Tarjetas / Abitab / Redpagos)'}
                </button>
              </div>

              <p className="text-base text-slate-600">
                ¿Preferís transferencia bancaria (BROU / Itaú / Santander / Prex)?{' '}
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '59899123456'}?text=${encodeURIComponent(
                    `Hola, quiero pagar por transferencia el curso: ${course.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-bold underline inline-flex items-center gap-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  Escribinos por WhatsApp y te lo activamos
                </a>
              </p>
            </div>
          )}
        </div>

        {/* Columna derecha 30%: Lista de clases */}
        <aside className="lg:col-span-4">
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 sticky top-24">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Temario del curso</h3>
            <ul className="space-y-3">
              {course.lessons.map((lesson, idx) => {
                const locked = !isUnlocked && !lesson.isPreview;
                const completed = completedIds.includes(lesson.id);
                const active = idx === currentIndex;

                return (
                  <li key={lesson.id}>
                    <button
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3 cursor-pointer ${
                        active
                          ? 'bg-blue-50 border-blue-600'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {locked ? (
                          <Lock className="w-5 h-5 text-slate-500" />
                        ) : completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-800 text-sm font-bold flex items-center justify-center">
                            {lesson.order}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-base text-slate-900 leading-snug">
                          {lesson.title}
                        </div>
                        <div className="text-sm text-slate-600 mt-1">
                          {lesson.duration} {lesson.isPreview && !course.isFree ? '· Muestra gratis' : ''}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
