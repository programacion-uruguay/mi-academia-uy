import Link from 'next/link';
import { Clock, ArrowRight, Building2, User, Layers } from 'lucide-react';
import { Course } from '@/data/mockCourses';

export default function CourseCard({ course }: { course: Course }) {
  const audienceLabel =
    course.audience === 'empresas'
      ? 'Para Empresas'
      : course.audience === 'personas'
      ? 'Para Personas'
      : 'Personas y Equipos';

  return (
    <article className="bg-white border border-[#E6E1D8] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#1B3B6F]/40 transition">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569] bg-[#F2EFE9] px-3 py-1 rounded-full">
            {course.audience === 'empresas' ? (
              <Building2 className="w-4 h-4 text-[#1E6B52]" />
            ) : (
              <User className="w-4 h-4 text-[#1B3B6F]" />
            )}
            {audienceLabel}
          </span>

          {course.isFree ? (
            <span className="inline-block bg-[#E6F4EF] text-[#1E6B52] font-bold text-sm px-3.5 py-1 rounded-full">
              GRATIS
            </span>
          ) : (
            <span className="inline-block bg-[#EDF2F9] text-[#1B3B6F] font-bold text-sm px-3.5 py-1 rounded-full">
              $ {course.priceUyu.toLocaleString('es-UY')} UYU
            </span>
          )}
        </div>

        <h3 className="font-editorial text-2xl font-bold text-[#182230] mb-2 leading-snug">
          {course.title}
        </h3>

        <p className="text-[#475569] text-base leading-relaxed mb-5">
          {course.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[#475569] mb-6 pt-3 border-t border-[#F2EFE9]">
          <span className="flex items-center gap-1.5 font-medium">
            <Layers className="w-4 h-4 text-[#1B3B6F]" />
            {course.modules.length} módulos
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Clock className="w-4 h-4 text-[#1B3B6F]" />
            {course.duration}
          </span>
        </div>
      </div>

      <div>
        <Link
          href={course.audience === 'empresas' ? '/empresas' : `/curso/${course.slug}`}
          className={`w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-base transition ${
            course.isFree
              ? 'bg-[#1E6B52] hover:bg-[#16523E] text-white'
              : 'bg-[#1B3B6F] hover:bg-[#142D57] text-white'
          }`}
        >
          <span>
            {course.audience === 'empresas'
              ? 'Ver plan para empresas'
              : course.isFree
              ? 'Entrar al aula gratis'
              : 'Ver temario y clase abierta'}
          </span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </article>
  );
}
