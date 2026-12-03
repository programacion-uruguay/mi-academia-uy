import Link from 'next/link';
import { BookOpen, Building2, UserCheck, Shield, GraduationCap } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur border-b border-[#E6E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 text-[#182230] group">
          <span className="bg-[#1B3B6F] text-white p-2.5 rounded-xl shadow-sm group-hover:bg-[#142D57] transition">
            <BookOpen className="w-6 h-6" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial font-bold text-xl sm:text-2xl block tracking-tight">
              Academia +40
            </span>
            <span className="text-xs sm:text-sm text-[#475569] font-medium block">
              Escuela Práctica de IA · Uruguay
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Navegación principal">
          <Link
            href="/"
            className="px-3 py-2.5 rounded-xl text-base font-semibold text-[#182230] hover:bg-[#F2EFE9] transition"
          >
            Cursos
          </Link>
          <Link
            href="/alumno"
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-base font-semibold text-[#1B3B6F] hover:bg-[#EDF2F9] transition"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Panel Alumno</span>
          </Link>
          <Link
            href="/empresas"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-base font-semibold text-[#182230] hover:bg-[#F2EFE9] transition"
          >
            <Building2 className="w-4 h-4 text-[#1E6B52]" />
            <span>Empresas</span>
          </Link>
          <Link
            href="/admin"
            className="hidden md:flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-base font-semibold text-[#475569] hover:bg-[#F2EFE9] transition"
          >
            <Shield className="w-4 h-4" />
            <span>Docente</span>
          </Link>
          <Link
            href="/entrar"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B3B6F] hover:bg-[#142D57] text-white text-base font-semibold transition shadow-sm"
          >
            <UserCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Entrar</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
