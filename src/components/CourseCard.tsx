import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { Course } from '@/data/mockCourses';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="bg-white border-2 border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-blue-500 transition">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          {course.isFree ? (
            <span className="inline-block bg-emerald-100 text-emerald-900 font-bold text-sm px-4 py-1.5 rounded-full">
              CURSO GRATIS
            </span>
          ) : (
            <span className="inline-block bg-blue-100 text-blue-900 font-bold text-sm px-4 py-1.5 rounded-full">
              $ {course.priceUyu.toLocaleString('es-UY')} UYU
            </span>
          )}
          <span className="flex items-center gap-1.5 text-slate-600 text-sm font-medium">
            <Clock className="w-4 h-4" />
            {course.duration}
          </span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-3 leading-snug">
          {course.title}
        </h2>

        <p className="text-slate-700 text-lg leading-relaxed mb-6">
          {course.description}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <Link
          href={`/curso/${course.slug}`}
          className="w-full flex items-center justify-center gap-2 py-4 px-5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-lg transition"
        >
          <span>{course.isFree ? 'Empezar curso gratis' : 'Ver temario y clase gratis'}</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </article>
  );
}
