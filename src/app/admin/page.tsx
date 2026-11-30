'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function AdminPage() {
  const [title, setTitle] = useState('');
  const [isFree, setIsFree] = useState(true);
  const [priceUyu, setPriceUyu] = useState('1490');
  const [savedList, setSavedList] = useState<Array<{ title: string; price: string }>>([]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSavedList([
      ...savedList,
      { title, price: isFree ? 'GRATIS' : `$ ${priceUyu} UYU` },
    ]);
    setTitle('');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Panel del Profesor</h1>
        <p className="text-lg text-slate-700 mb-8">
          Creá cursos gratuitos o pagos en pesos uruguayos. (Conectá Supabase para guardarlos en tu base de datos real).
        </p>

        <form onSubmit={handleAdd} className="space-y-5">
          <div>
            <label className="block font-bold text-lg mb-2">Nombre del curso</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Computación práctica para la vida diaria"
              className="w-full px-4 py-3.5 text-lg border-2 border-slate-300 rounded-xl"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 font-bold text-lg cursor-pointer">
              <input
                type="checkbox"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="w-5 h-5"
              />
              Es un curso gratuito
            </label>
          </div>

          {!isFree && (
            <div>
              <label className="block font-bold text-lg mb-2">Precio en Pesos Uruguayos ($ UYU)</label>
              <input
                type="number"
                value={priceUyu}
                onChange={(e) => setPriceUyu(e.target.value)}
                className="w-full max-w-xs px-4 py-3.5 text-lg border-2 border-slate-300 rounded-xl"
              />
            </div>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 py-4 px-6 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-lg cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" />
            Agregar curso a la lista
          </button>
        </form>

        {savedList.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-200">
            <h2 className="text-xl font-bold mb-3">Cursos cargados en esta sesión:</h2>
            <ul className="space-y-2">
              {savedList.map((item, idx) => (
                <li key={idx} className="flex justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold">{item.title}</span>
                  <span className="font-semibold text-blue-800">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
