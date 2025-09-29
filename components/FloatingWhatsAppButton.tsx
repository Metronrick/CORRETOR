
import React from 'react';

const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/5519991040138" // Replace with your WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-transform transform hover:scale-110 z-40"
      aria-label="Fale conosco no WhatsApp"
    >
      <i className="fab fa-whatsapp fa-3x"></i>
    </a>
  );
};

export default FloatingWhatsAppButton;