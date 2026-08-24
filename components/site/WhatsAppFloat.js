'use client';

import { SITE, waLink } from '@/lib/data/site';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloat() {
  return (
    <a
      href={waLink('Hi Nivoram, I\u2019d like some help choosing a gift.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nivoram on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline text-sm font-medium">Chat with Nivoram</span>
    </a>
  );
}
