'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '59899123456';
  const text = encodeURIComponent('Hola, tengo una consulta sobre los cursos de Academia +40 UY.');
  const url = `https://wa.me/${phone}?text=${text}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base sm:text-lg px-5 py-4 rounded-full shadow-xl border-2 border-white transition"
      aria-label="Contactar soporte por WhatsApp"
    >
      <MessageCircle className="w-6 h-6 shrink-0" />
      <span>¿Dudas? WhatsApp</span>
    </a>
  );
}
