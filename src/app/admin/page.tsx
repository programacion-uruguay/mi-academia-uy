'use client';

import { useState } from 'react';
import { PlusCircle, Layers } from 'lucide-react';
import { MOCK_COURSES } from '@/data/mockCourses';

export default function AdminPage() {
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState<'personas' | 'empresas' | 'ambos'>('ambos');
  const [modulesCount, setModulesCount] = useState('3');
  const [isFree, setIsFree] = useState(false);
  const [priceUyu, setPriceUyu] = useState('1890');
  const [savedList, setSavedList] = useState<
    Array<{ title: string; audience: string; modules: string; price: string }>
  >([]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSavedList([
      ...savedList,
      {
        title,
        audience:
          audience === 'empresas'
            ? 'Empresas'
            : audience === 'personas'
            ? 'Personas'
            : 'Personas y Empresas',
        modules: `${modulesCount} módulos`,
        price: isFree ? 'GRATIS' : `$ ${Number(priceUyu).toLocaleString('es-UY')} UYU`,
      },
    ]);
    setTitle('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 shadow-sm">
        <h1 className="font-editorial text-3xl font-bold text-[#182230] mb-2">
          Panel del Docente
        </h1>
        <p className="text-lg text-[#475569] mb-8">
          Planificá nuevos cursos de Inteligencia Artificial por módulos, definí si están orientados a personas o empresas y configurá su valor en pesos uruguayos.
        </p>

        <form onSubmit={handleAdd} className="space-y-5">
          <div>
            <label className="block font-semibold text-base text-[#182230] mb-1.5">
              Título del curso de IA
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: IA para Estudios Contables y Administrativos"
              className="w-full px-4 py-3.5 text-lg border border-[#E6E1D8] rounded-xl"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-base text-[#182230] mb-1.5">
                Público objetivo
              </label>
              <select
                value={audience}
                onChange={(e) =>
                  setAudience(e.target.value as 'personas' | 'empresas' | 'ambos')
                }
                className="w-full px-4 py-3.5 text-lg border border-[#E6E1D8] rounded-xl bg-white"
              >
                <option value="ambos">Personas y Empresas</option>
                <option value="personas">Solo Personas (+40)</option>
                <option value="empresas">Solo Empresas (B2B)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-base text-[#182230] mb-1.5">
                Cantidad de módulos (semanas)
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={modulesCount}
                onChange={(e) => setModulesCount(e.target.value)}
                className="w-full px-4 py-3.5 text-lg border border-[#E6E1D8] rounded-xl"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <label className="flex items-center gap-2.5 font-semibold text-base text-[#182230] cursor-pointer">
              <input
                type="checkbox"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="w-5 h-5 accent-[#1E6B52]"
              />
              Es un curso gratuito de bienvenida
            </label>
          </div>

          {!isFree && (
            <div>
              <label className="block font-semibold text-base text-[#182230] mb-1.5">
                Precio en Pesos Uruguayos ($ UYU)
              </label>
              <input
                type="number"
                value={priceUyu}
                onChange={(e) => setPriceUyu(e.target.value)}
                className="w-full max-w-xs px-4 py-3.5 text-lg border border-[#E6E1D8] rounded-xl"
              />
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 py-4 px-6 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-lg transition cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Agregar borrador de curso</span>
          </button>
        </form>

        {savedList.length > 0 && (
          <div className="mt-8 pt-6 border-t border-[#E6E1D8]">
            <h2 className="font-editorial text-xl font-bold mb-3 text-[#182230]">
              Nuevos cursos en esta sesión:
            </h2>
            <ul className="space-y-2.5">
              {savedList.map((item, idx) => (
                <li
                  key={idx}
                  className="flex flex-wrap justify-between items-center gap-2 p-4 bg-[#FAF8F5] rounded-xl border border-[#E6E1D8]"
                >
                  <div>
                    <span className="font-bold text-[#182230] block">{item.title}</span>
                    <span className="text-sm text-[#475569]">
                      {item.audience} · {item.modules}
                    </span>
                  </div>
                  <span className="font-bold text-[#1B3B6F]">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Resumen de cursos actuales */}
      <div className="bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-8 shadow-sm">
        <h2 className="font-editorial text-2xl font-bold text-[#182230] mb-4 flex items-center gap-2">
          <Layers className="w-6 h-6 text-[#1E6B52]" />
          <span>Catálogo publicado actualmente ({MOCK_COURSES.length} cursos)</span>
        </h2>
        <div className="divide-y divide-[#F2EFE9]">
          {MOCK_COURSES.map((c) => (
            <div key={c.id} className="py-3.5 flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold text-[#182230]">{c.title}</p>
                <p className="text-sm text-[#475569]">
                  {c.modules.length} módulos · {c.level}
                </p>
              </div>
              <span className="font-bold text-[#1B3B6F]">
                {c.isFree ? 'GRATIS' : `$ ${c.priceUyu.toLocaleString('es-UY')} UYU`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
