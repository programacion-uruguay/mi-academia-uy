'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Users,
  CheckCircle2,
  Award,
  BarChart3,
  ArrowRight,
  Send,
} from 'lucide-react';

const SAMPLE_EMPLOYEES = [
  { name: 'Laura Fernández', area: 'Administración', progress: 100, status: 'Certificado emitido' },
  { name: 'Roberto Gómez', area: 'Ventas', progress: 75, status: 'Módulo 3 en curso' },
  { name: 'Silvia Méndez', area: 'Contaduría', progress: 100, status: 'Certificado emitido' },
  { name: 'Jorge Pereira', area: 'Logística', progress: 50, status: 'Módulo 2 en curso' },
];

export default function EmpresasPage() {
  const [seats, setSeats] = useState(10);
  const [modality, setModality] = useState<'async' | 'hybrid'>('hybrid');
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [sent, setSent] = useState(false);

  const pricePerSeat = modality === 'async' ? 1490 : 2190;
  const discount = seats >= 20 ? 0.15 : seats >= 10 ? 0.1 : 0;
  const totalUyu = Math.round(seats * pricePerSeat * (1 - discount));

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactEmail.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Hero B2B */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-sm">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1E6B52]">
            <Building2 className="w-4 h-4" />
            Capacitación Corporativa · Uruguay
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#182230] leading-tight">
            Capacitá a tu equipo en Inteligencia Artificial con un método pensado para adultos +40
          </h1>
          <p className="text-lg text-[#475569] leading-relaxed">
            Evitá cursos técnicos que frustran al personal. Tus colaboradores aprenden paso a paso a redactar mejor, ordenar planillas y atender clientes usando IA de forma segura.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#simulador"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-lg transition"
            >
              <span>Calcular inversión para mi equipo</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <Link
              href="/curso/programa-corporativo-ia-equipos"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E1D8] text-[#182230] font-semibold text-lg border border-[#E6E1D8] transition"
            >
              Ver clase abierta del programa
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-[#E6E1D8] bg-[#F2EFE9]">
            <img
              src="/images/companies-team-ai.jpg"
              alt="Equipo corporativo adulto capacitándose en Inteligencia Artificial"
              className="w-full h-auto object-cover aspect-[16/11]"
            />
          </div>
        </div>
      </section>

      {/* Simulador de Plan + Formulario */}
      <section
        id="simulador"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
      >
        <div className="lg:col-span-7 bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-9 space-y-6 shadow-sm">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#182230]">
              Simulador de Plan para Empresas
            </h2>
            <p className="text-[#475569] text-base mt-1">
              Estimá la inversión en pesos uruguayos (facturación con RUT).
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="seats-range" className="font-semibold text-lg text-[#182230]">
                Cantidad de empleados a capacitar:
              </label>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EDF2F9] text-[#1B3B6F] font-bold text-lg">
                <Users className="w-5 h-5" />
                {seats} personas
              </span>
            </div>
            <input
              id="seats-range"
              type="range"
              min={5}
              max={50}
              step={5}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-full accent-[#1B3B6F] h-3 cursor-pointer"
            />
            <div className="flex justify-between text-sm text-[#475569]">
              <span>5 personas</span>
              <span>25 personas</span>
              <span>50 personas</span>
            </div>
          </div>

          <div className="space-y-3">
            <span className="block font-semibold text-lg text-[#182230]">
              Modalidad de acompañamiento:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setModality('async')}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                  modality === 'async'
                    ? 'border-[#1B3B6F] bg-[#EDF2F9]'
                    : 'border-[#E6E1D8] bg-[#FAF8F5]'
                }`}
              >
                <span className="font-bold text-base text-[#182230] block">
                  Aula Virtual a su ritmo
                </span>
                <span className="text-sm text-[#475569]">
                  Módulos grabados, guías PDF, prompts y soporte por foro.
                </span>
              </button>

              <button
                type="button"
                onClick={() => setModality('hybrid')}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                  modality === 'hybrid'
                    ? 'border-[#1E6B52] bg-[#E6F4EF]'
                    : 'border-[#E6E1D8] bg-[#FAF8F5]'
                }`}
              >
                <span className="font-bold text-base text-[#182230] block">
                  Aula + 2 Talleres en Vivo
                </span>
                <span className="text-sm text-[#475569]">
                  Incluye 2 sesiones por Zoom adaptadas a los casos de tu empresa.
                </span>
              </button>
            </div>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E6E1D8] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-sm text-[#475569] block">
                Inversión total estimada {discount > 0 ? `(incluye ${discount * 100}% desc. por volumen)` : ''}
              </span>
              <span className="font-editorial text-3xl font-bold text-[#1B3B6F]">
                $ {totalUyu.toLocaleString('es-UY')} UYU
              </span>
              <span className="text-sm text-[#475569] block">
                + IVA · Factura oficial con RUT
              </span>
            </div>
            <ul className="text-sm text-[#182230] space-y-1.5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E6B52]" />
                Panel de seguimiento para RRHH
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E6B52]" />
                Certificados individuales
              </li>
            </ul>
          </div>
        </div>

        {/* Formulario de contacto rápido */}
        <div className="lg:col-span-5 bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-9 shadow-sm">
          <h3 className="font-editorial text-2xl font-bold text-[#182230] mb-2">
            Solicitar propuesta formal
          </h3>
          <p className="text-[#475569] text-base mb-6">
            Te enviamos el programa detallado y habilitamos 2 accesos de prueba para Gerencia o RRHH.
          </p>

          {sent ? (
            <div className="bg-[#E6F4EF] border border-[#1E6B52]/30 rounded-2xl p-6 space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#1E6B52]" />
              <h4 className="font-editorial text-xl font-bold text-[#182230]">
                ¡Solicitud recibida!
              </h4>
              <p className="text-base text-[#182230]">
                Preparamos la propuesta para <strong>{companyName}</strong> ({seats} cupos) y te escribimos a{' '}
                <strong>{contactEmail}</strong> en menos de 24 horas hábiles.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRequest} className="space-y-4">
              <div>
                <label className="block font-semibold text-base text-[#182230] mb-1.5">
                  Nombre de la empresa
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ej: Distribuidora del Sur S.A."
                  className="w-full px-4 py-3.5 rounded-xl border border-[#E6E1D8] text-base"
                />
              </div>

              <div>
                <label className="block font-semibold text-base text-[#182230] mb-1.5">
                  Correo de contacto (RRHH o Dirección)
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="rrhh@empresa.com.uy"
                  className="w-full px-4 py-3.5 rounded-xl border border-[#E6E1D8] text-base"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white font-semibold text-lg transition cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span>Pedir propuesta y demo</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Vista previa del Panel de Seguimiento para RRHH */}
      <section className="bg-white border border-[#E6E1D8] rounded-3xl p-7 sm:p-10 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#EDF2F9] text-[#1B3B6F] flex items-center justify-center shrink-0">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#182230]">
                Así ve el avance tu área de RRHH o Gerencia
              </h2>
              <p className="text-[#475569] text-base">
                Un reporte claro sin planillas complicadas: quién ingresó, qué módulo cursa y quién completó su certificado.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E1D8] text-sm uppercase tracking-wider text-[#475569]">
                <th className="py-3 px-4">Colaborador</th>
                <th className="py-3 px-4">Área</th>
                <th className="py-3 px-4">Avance</th>
                <th className="py-3 px-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EFE9] text-base">
              {SAMPLE_EMPLOYEES.map((emp) => (
                <tr key={emp.name} className="hover:bg-[#FAF8F5]">
                  <td className="py-4 px-4 font-semibold text-[#182230]">{emp.name}</td>
                  <td className="py-4 px-4 text-[#475569]">{emp.area}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-28 h-2.5 bg-[#F2EFE9] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1E6B52]"
                          style={{ width: `${emp.progress}%` }}
                        />
                      </div>
                      <span className="font-semibold text-sm text-[#182230]">
                        {emp.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full ${
                        emp.progress === 100
                          ? 'bg-[#E6F4EF] text-[#1E6B52]'
                          : 'bg-[#EDF2F9] text-[#1B3B6F]'
                      }`}
                    >
                      {emp.progress === 100 && <Award className="w-4 h-4" />}
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
