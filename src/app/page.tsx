'use client';

import { useState } from 'react';
import { MOCK_COURSES } from '@/data/mockCourses';
import CourseCard from '@/components/CourseCard';

export default function HomePage() {
  const [filter, setFilter] = useState<'all' | 'free' | 'paid'>('all');

  const filteredCourses = MOCK_COURSES.filter((c) => {
    if (filter === 'free') return c.isFree;
    if (filter === 'paid') return !c.isFree;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <section className="bg-white border-2 border-slate-200 rounded-3xl p-8 sm:p-10 mb-10 shadow-sm">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
          Aprendé a tu ritmo, con explicaciones claras y sin complicaciones
        </h1>
        <p className="text-xl text-slate-700 max-w-3xl leading-relaxed mb-8">
          Elegí un curso gratuito para probar la plataforma o inscribite en nuestros cursos completos en pesos uruguayos (tarjetas, Abitab o Redpagos).
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3.5 rounded-xl font-bold text-lg border-2 transition cursor-pointer ${
              filter === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Todos los cursos
          </button>
          <button
            onClick={() => setFilter('free')}
            className={`px-6 py-3.5 rounded-xl font-bold text-lg border-2 transition cursor-pointer ${
              filter === 'free'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Solo gratis
          </button>
          <button
            onClick={() => setFilter('paid')}
            className={`px-6 py-3.5 rounded-xl font-bold text-lg border-2 transition cursor-pointer ${
              filter === 'paid'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Cursos completos ($ UYU)
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </section>
    </div>
  );
}
