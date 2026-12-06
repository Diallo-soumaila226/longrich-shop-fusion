
import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({
  phone = '22670713314',
  message = 'Bonjour Longrich Shop ! Je souhaite obtenir des informations sur vos produits.'
}) {
  const number = phone.replace(/\D/g, '');
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      className="whatsapp-floating-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Longrich Shop sur WhatsApp"
    >
      <MessageCircle size={25} />
      <span>Contactez-nous</span>
    </a>
  );
}
