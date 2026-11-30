import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Academia +40 UY | Cursos claros y a tu ritmo',
  description: 'Plataforma de cursos online diseñada en Uruguay para mayores de 40 años.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-UY">
      <body className="bg-[#F8FAFC] text-[#0F172A] text-[18px] antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-slate-200 py-8 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-slate-600 text-base">
            Academia +40 UY · Educación clara, simple y a tu ritmo en Uruguay.
          </div>
        </footer>
        <WhatsAppButton />
      </body>
    </html>
  );
}
