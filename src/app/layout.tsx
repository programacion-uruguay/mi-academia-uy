import type { Metadata } from 'next';
import { Lora, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import WhatsAppButton from '@/components/WhatsAppButton';

const lora = Lora({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-lora',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Academia +40 UY | Escuela Práctica de IA para Personas y Empresas',
  description:
    'Plataforma de formación en Inteligencia Artificial diseñada para adultos +40 y equipos de trabajo en Uruguay. Clases claras, ejercicios prácticos y certificados.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-UY" className={`${lora.variable} ${jakarta.variable}`}>
      <body className="bg-[#FAF8F5] text-[#182230] text-[18px] antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-[#F2EFE9] border-t border-[#E6E1D8] py-10 mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#475569] text-base">
            <div>
              <strong className="text-[#182230] font-semibold">Academia +40 UY</strong> · Escuela Práctica de Inteligencia Artificial
            </div>
            <div className="text-sm sm:text-base">
              Montevideo, Uruguay · Atención cercana para personas y empresas
            </div>
          </div>
        </footer>
        <WhatsAppButton />
      </body>
    </html>
  );
}
