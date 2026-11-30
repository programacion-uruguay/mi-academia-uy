import Link from 'next/link';
import { BookOpen, UserCheck, Shield } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 text-slate-900 font-bold text-xl sm:text-2xl">
          <span className="bg-blue-700 text-white p-2.5 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </span>
          <span>Academia +40 UY</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="px-4 py-3 rounded-xl text-base sm:text-lg font-semibold text-slate-800 hover:bg-slate-100 transition"
          >
            Cursos
          </Link>
          <Link
            href="/admin"
            className="hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <Shield className="w-5 h-5" />
            Profesor
          </Link>
          <Link
            href="/entrar"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-base sm:text-lg font-semibold transition shadow-sm"
          >
            <UserCheck className="w-5 h-5" />
            <span>Entrar</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
