import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down a bit
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          className="fixed bottom-6 right-6 z-50 flex items-center"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <AnimatePresence>
            {showTooltip && (
              <motion.div 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="mr-4 bg-white text-rgb-dark font-bold text-sm px-4 py-2 rounded-lg shadow-lg border border-gray-100 hidden sm:block"
              >
                Falar agora
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45 border-r border-t border-gray-100"></div>
              </motion.div>
            )}
          </AnimatePresence>

          <a 
            href="https://wa.me/5562999971002?text=Ol%C3%A1%2C%20queria%20falar%20com%20um%20especialista%20da%20RGB%20Impertintas!"
            target="_blank"
            rel="noreferrer"
            className="w-[60px] h-[60px] bg-whatsapp flex items-center justify-center rounded-full text-white shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform relative group"
            aria-label="Fale conosco no WhatsApp"
          >
            {/* Pulse rings */}
            <div className="absolute inset-0 rounded-full border-2 border-whatsapp animate-ping opacity-50"></div>
            
            <MessageCircle className="w-8 h-8" fill="white" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
