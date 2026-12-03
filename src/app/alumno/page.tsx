'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MOCK_COURSES } from '@/data/mockCourses';
import {
  PlayCircle,
  Award,
  BookOpenCheck,
  ArrowRight,
  CheckCircle2,
  Building2,
  Sparkles,
  Clock,
} from 'lucide-react';

export default function StudentDashboardPage() {
  const [studentName] = useState('María Eugenia Silva');
  const [accountType, setAccountType] = useState<'individual' | 'empresa'>('individual');

  // Cursos de ejemplo en los que el alumno está inscripto
  const enrolledCourses = [
    {
      course: MOCK_COURSES[0], // Primeros pasos con IA (Gratis)
      progressPercent: 67,
      completedCount: 2,
      totalActivities: 3,
      nextStep: 'Módulo 2 · Responder mensajes difíciles con calma',
    },
    {
      course: MOCK_COURSES[1], // IA Práctica para Profesionales +40
      progressPercent: 25,
      completedCount: 1,
      totalActivities: 4,
      nextStep: 'Módulo 1 · Excel sin dolor: fórmulas y análisis simple',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      {/* Cabecera de bienvenida */}
      <section className="bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold uppercase tracking-wider text-[#1E6B52]">
              Panel del Alumno · Mi Aula
            </span>
            {accountType === 'empresa' && (
              <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#EDF2F9] text-[#1B3B6F] px-3 py-1 rounded-full">
                <Building2 className="w-3.5 h-3.5" />
                Cuenta Corporativa · Distribuidora del Sur
              </span>
            )}
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#182230]">
            ¡Hola, {studentName}!
          </h1>
          <p className="text-lg text-[#475569]">
            Acá tenés tus cursos de Inteligencia Artificial, tu avance por módulo y tus certificados.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 bg-[#F2EFE9] p-1.5 rounded-xl self-start">
          <button
            type="button"
            onClick={() => setAccountType('individual')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
              accountType === 'individual'
                ? 'bg-white text-[#182230] shadow-sm'
                : 'text-[#475569]'
            }`}
          >
            Vista Alumno Individual
          </button>
          <button
            type="button"
            onClick={() => setAccountType('empresa')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
              accountType === 'empresa'
                ? 'bg-white text-[#182230] shadow-sm'
                : 'text-[#475569]'
            }`}
          >
            Vista Empleado (Empresa)
          </button>
        </div>
      </section>

      {/* Resumen rápido */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EDF2F9] text-[#1B3B6F] flex items-center justify-center shrink-0">
            <BookOpenCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-[#475569] font-medium">Cursos activos</p>
            <p className="font-editorial text-2xl font-bold text-[#182230]">
              {enrolledCourses.length} cursos
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#E6F4EF] text-[#1E6B52] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-[#475569] font-medium">Actividades completadas</p>
            <p className="font-editorial text-2xl font-bold text-[#182230]">
              3 de 7
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-[#475569] font-medium">Certificados</p>
            <p className="font-editorial text-2xl font-bold text-[#182230]">
              1 disponible
            </p>
          </div>
        </div>
      </section>

      {/* Continuar donde lo dejaste */}
      <section className="bg-[#F2EFE9] border border-[#E6E1D8] rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#B45309]">
            <Sparkles className="w-4 h-4" />
            Continuar donde lo dejaste
          </span>
          <h2 className="font-editorial text-2xl font-bold text-[#182230]">
            {enrolledCourses[0].course.title}
          </h2>
          <p className="text-base text-[#475569]">
            Próxima actividad: <strong className="text-[#182230]">{enrolledCourses[0].nextStep}</strong>
          </p>
        </div>

        <Link
          href={`/curso/${enrolledCourses[0].course.slug}`}
          className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-lg transition shadow-sm shrink-0"
        >
          <PlayCircle className="w-5 h-5" />
          <span>Retomar clase</span>
        </Link>
      </section>

      {/* Mis Cursos Inscritos */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230]">
            Mis cursos
          </h2>
          <Link
            href="/#catalogo"
            className="text-base font-semibold text-[#1B3B6F] hover:underline"
          >
            + Explorar más cursos de IA
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrolledCourses.map(({ course, progressPercent, completedCount, totalActivities, nextStep }) => (
            <article
              key={course.id}
              className="bg-white border border-[#E6E1D8] rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-sm text-[#475569]">
                  <span className="font-semibold text-[#1B3B6F] bg-[#EDF2F9] px-3 py-1 rounded-full">
                    {course.modules.length} módulos
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl font-bold text-[#182230] leading-snug">
                  {course.title}
                </h3>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold text-[#475569]">
                    <span>Progreso ({completedCount} de {totalActivities})</span>
                    <span className="text-[#1E6B52]">{progressPercent}%</span>
                  </div>
                  <div className="h-3 bg-[#F2EFE9] rounded-full overflow-hidden border border-[#E6E1D8]">
                    <div
                      className="h-full bg-[#1E6B52]"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#475569]">
                  <strong className="text-[#182230]">Sigue:</strong> {nextStep}
                </p>
              </div>

              <Link
                href={`/curso/${course.slug}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-base transition"
              >
                <span>Entrar al aula del curso</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
