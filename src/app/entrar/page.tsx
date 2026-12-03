'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Mail, Building2, CheckCircle2, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [mode, setMode] = useState<'individual' | 'company'>('individual');
  const [email, setEmail] = useState('');
  const [companyCode, setCompanyCode] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/alumno` },
    });
    setLoading(false);
    if (error) {
      alert('Modo demostración activo: aún no configuraste Supabase. Usá el botón verde de abajo para entrar directo al Panel del Alumno.');
    } else {
      setSent(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 sm:py-16 space-y-6">
      <div className="bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 shadow-sm space-y-6">
        <div>
          <h1 className="font-editorial text-3xl font-bold text-[#182230] mb-2">
            Ingresá a tu Aula Virtual
          </h1>
          <p className="text-lg text-[#475569]">
            Sin contraseñas difíciles: te enviamos un enlace directo a tu correo.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#F2EFE9] rounded-xl">
          <button
            type="button"
            onClick={() => {
              setMode('individual');
              setSent(false);
            }}
            className={`py-2.5 px-3 rounded-lg font-semibold text-base transition cursor-pointer ${
              mode === 'individual'
                ? 'bg-white text-[#182230] shadow-sm'
                : 'text-[#475569]'
            }`}
          >
            Alumno Individual
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('company');
              setSent(false);
            }}
            className={`py-2.5 px-3 rounded-lg font-semibold text-base transition cursor-pointer ${
              mode === 'company'
                ? 'bg-white text-[#182230] shadow-sm'
                : 'text-[#475569]'
            }`}
          >
            Acceso Empresa
          </button>
        </div>

        {sent ? (
          <div className="bg-[#E6F4EF] border border-[#1E6B52]/30 text-[#182230] rounded-2xl p-6 space-y-2">
            <CheckCircle2 className="w-7 h-7 text-[#1E6B52]" />
            <p className="text-lg">
              <strong>¡Listo!</strong> Revisá tu correo <strong>{email}</strong> y hacé clic en el botón de ingreso que te enviamos.
            </p>
          </div>
        ) : (
          <form onSubmit={handleMagicLink} className="space-y-5">
            {mode === 'company' && (
              <div>
                <label
                  htmlFor="company-code"
                  className="block font-semibold text-base text-[#182230] mb-1.5"
                >
                  Código de tu empresa (provisto por RRHH)
                </label>
                <div className="relative">
                  <Building2 className="w-5 h-5 text-[#475569] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    id="company-code"
                    type="text"
                    required
                    placeholder="Ej: SUR-IA-2026"
                    value={companyCode}
                    onChange={(e) => setCompanyCode(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 text-lg border border-[#E6E1D8] rounded-xl focus:border-[#1B3B6F] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block font-semibold text-base text-[#182230] mb-1.5"
              >
                {mode === 'company' ? 'Tu correo laboral' : 'Tu correo electrónico'}
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="nombre@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 text-lg border border-[#E6E1D8] rounded-xl focus:border-[#1B3B6F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-lg transition cursor-pointer disabled:opacity-60"
            >
              <Mail className="w-5 h-5" />
              <span>{loading ? 'Enviando enlace...' : 'Enviarme enlace de acceso'}</span>
            </button>
          </form>
        )}

        <div className="pt-5 border-t border-[#E6E1D8] space-y-3">
          <p className="text-sm text-[#475569] text-center">
            ¿Querés probar cómo se ve el Panel del Alumno ahora mismo sin configurar correo?
          </p>
          <Link
            href="/alumno"
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-base transition"
          >
            <span>Entrar en modo demo al Panel del Alumno</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
