'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '59899123456';
  const text = encodeURIComponent(
    'Hola, tengo una consulta sobre los cursos de IA de Academia +40 UY.'
  );
  const url = `https://wa.me/${phone}?text=${text}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-[#1E6B52] hover:bg-[#16523E] text-white font-semibold text-base sm:text-lg px-5 py-3.5 rounded-full shadow-lg border-2 border-[#FAF8F5] transition"
      aria-label="Contactar soporte por WhatsApp"
    >
      <MessageCircle className="w-6 h-6 shrink-0" />
      <span>¿Dudas? Escribinos</span>
    </a>
  );
}
