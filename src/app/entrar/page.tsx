'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Mail } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    setLoading(false);
    if (error) {
      alert('Configurá tus claves de Supabase en .env.local para enviar correos reales.');
    } else {
      setSent(true);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-14">
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
          Entrá a tus cursos sin contraseñas
        </h1>
        <p className="text-lg text-slate-700 mb-6">
          Escribí tu correo electrónico y te enviamos un botón directo para ingresar. Así no tenés que recordar claves difíciles.
        </p>

        {sent ? (
          <div className="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 rounded-2xl p-6 text-lg">
            <strong>¡Listo!</strong> Revisá tu correo <strong>{email}</strong> y hacé clic en el enlace que te enviamos.
          </div>
        ) : (
          <form onSubmit={handleMagicLink} className="space-y-5">
            <div>
              <label htmlFor="email" className="block font-bold text-lg text-slate-900 mb-2">
                Tu correo electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="ejemplo@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 text-lg border-2 border-slate-300 rounded-xl focus:border-blue-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-lg transition cursor-pointer disabled:opacity-60"
            >
              <Mail className="w-5 h-5" />
              {loading ? 'Enviando enlace...' : 'Enviarme enlace de acceso'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
