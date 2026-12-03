'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MOCK_COURSES } from '@/data/mockCourses';
import CourseCard from '@/components/CourseCard';
import {
  BookOpenCheck,
  Sparkles,
  Award,
  Building2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

type FilterType = 'all' | 'free' | 'personas' | 'empresas';

export default function HomePage() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredCourses = MOCK_COURSES.filter((c) => {
    if (filter === 'free') return c.isFree;
    if (filter === 'personas') return c.audience === 'personas' || c.audience === 'ambos';
    if (filter === 'empresas') return c.audience === 'empresas' || c.audience === 'ambos';
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Hero Editorial */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-sm">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-sm font-bold uppercase tracking-wider text-[#1E6B52]">
            Formación práctica en Inteligencia Artificial · +40 años
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#182230] leading-[1.18] tracking-tight">
            Aprendé a trabajar con IA, con explicaciones claras y a tu ritmo
          </h1>
          <p className="text-lg sm:text-xl text-[#475569] leading-relaxed">
            Un aula virtual pensada para adultos con experiencia laboral y equipos de empresas. Sin tecnicismos intimidantes: videos cortos, ejercicios copiables y guías en PDF.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-lg transition shadow-sm"
            >
              <span>Ver cursos individuales</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <Link
              href="/empresas"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E1D8] text-[#182230] font-semibold text-lg border border-[#E6E1D8] transition"
            >
              <Building2 className="w-5 h-5 text-[#1E6B52]" />
              <span>Capacitar a mi empresa</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-base text-[#475569]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#1E6B52]" />
              Curso inicial 100% gratis
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#1E6B52]" />
              Pagos en $ UYU o factura con RUT
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-[#E6E1D8] shadow-sm bg-[#F2EFE9]">
            <img
              src="/images/hero-adults-ai.jpg"
              alt="Adultos profesionales aprendiendo a trabajar con Inteligencia Artificial en un ambiente tranquilo"
              className="w-full h-auto object-cover aspect-[16/11]"
            />
          </div>
        </div>
      </section>

      {/* Cómo funciona el aula estilo Moodle amigable */}
      <section aria-labelledby="como-funciona-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="como-funciona-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230]"
          >
            Un aula virtual ordenada, sin menús confusos
          </h2>
          <p className="text-[#475569] text-lg mt-2">
            Tomamos lo mejor de la educación estructurada por módulos y quitamos todo lo que distrae.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#EDF2F9] text-[#1B3B6F] flex items-center justify-center">
              <BookOpenCheck className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-xl font-bold text-[#182230]">
              1. Módulos cortos y guías PDF
            </h3>
            <p className="text-[#475569] text-base leading-relaxed">
              Clases de 6 a 12 minutos divididas por semanas o temas, con botón para agrandar la letra y material imprimible.
            </p>
          </div>

          <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-xl font-bold text-[#182230]">
              2. Prompts listos para copiar
            </h3>
            <p className="text-[#475569] text-base leading-relaxed">
              En cada clase tenés ejemplos reales para copiar con un clic y probar hoy mismo en ChatGPT, Claude o Copilot.
            </p>
          </div>

          <div className="bg-white border border-[#E6E1D8] rounded-2xl p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#E6F4EF] text-[#1E6B52] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-xl font-bold text-[#182230]">
              3. Autoevaluación y Certificado
            </h3>
            <p className="text-[#475569] text-base leading-relaxed">
              Cuestionarios breves sin reloj ni presión para afianzar lo aprendido, con certificado descargable al finalizar.
            </p>
          </div>
        </div>
      </section>

      {/* Catálogo de cursos */}
      <section id="catalogo" aria-labelledby="catalogo-heading" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2
              id="catalogo-heading"
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230]"
            >
              Cursos de Inteligencia Artificial
            </h2>
            <p className="text-[#475569] text-lg mt-1">
              Empezá con el curso gratuito o elegí el programa que mejor se adapte a tu trabajo.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar cursos">
            {(
              [
                { key: 'all', label: 'Todos' },
                { key: 'free', label: 'Gratis para empezar' },
                { key: 'personas', label: 'Para Personas' },
                { key: 'empresas', label: 'Para Empresas' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={`px-4 py-2.5 rounded-xl font-semibold text-base border transition cursor-pointer ${
                  filter === item.key
                    ? 'bg-[#182230] text-white border-[#182230]'
                    : 'bg-white text-[#182230] border-[#E6E1D8] hover:bg-[#F2EFE9]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Sección Empresas B2B */}
      <section className="bg-[#F2EFE9] border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-[#E6E1D8] shadow-sm bg-white">
            <img
              src="/images/companies-team-ai.jpg"
              alt="Equipo de trabajo adulto capacitándose en Inteligencia Artificial en una empresa"
              className="w-full h-auto object-cover aspect-[16/11]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <p className="text-sm font-bold uppercase tracking-wider text-[#1E6B52]">
            Solución para Empresas y PyMEs
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230] leading-snug">
            ¿Querés que tu equipo +40 incorpore la IA sin resistencia ni frustración?
          </h2>
          <p className="text-lg text-[#475569] leading-relaxed">
            Asigná cupos a tus empleados, hacé seguimiento de su avance módulo por módulo desde un panel simple de RRHH y emití certificados de capacitación con facturación local en Uruguay.
          </p>
          <div className="pt-2">
            <Link
              href="/empresas"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-lg transition shadow-sm"
            >
              <span>Simular plan para mi equipo</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
