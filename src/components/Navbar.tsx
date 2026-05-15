import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Produtos', href: '#produtos' },
    { name: 'Impermeabilizantes', href: '#categorias' },
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="flex items-end h-10 overflow-hidden">
            <div className="w-3 bg-rgb-red h-full rounded-t-sm transform group-hover:scale-y-110 origin-bottom transition-transform"></div>
            <div className="w-3 bg-rgb-green h-4/5 rounded-t-sm mx-1 transform group-hover:scale-y-110 origin-bottom transition-transform delay-75"></div>
            <div className="w-3 bg-rgb-blue h-3/5 rounded-t-sm transform group-hover:scale-y-110 origin-bottom transition-transform delay-150"></div>
          </div>
          <div className="flex flex-col ml-1">
            <span className={`font-display font-bold text-2xl tracking-tight leading-none ${isScrolled ? 'text-rgb-dark' : 'text-white drop-shadow-md'}`}>
              RGB
            </span>
            <span className={`text-[10px] font-bold tracking-widest uppercase leading-none mt-0.5 ${isScrolled ? 'text-rgb-dark/80' : 'text-white/90 drop-shadow-md'}`}>
              Impertintas
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-rgb-blue ${
                isScrolled ? 'text-rgb-dark/80' : 'text-white drop-shadow-md'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex items-center gap-4 ml-4">
            <a href="tel:+5562999971002" className={`flex items-center gap-2 text-sm font-semibold hover:text-rgb-red transition-colors ${isScrolled ? 'text-rgb-dark' : 'text-white drop-shadow-sm'}`}>
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/5562999971002?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20RGB%20Impertintas!"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Fale pelo WhatsApp</span>
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={`lg:hidden p-2 rounded-md ${isScrolled ? 'text-rgb-dark' : 'text-white drop-shadow-md'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg lg:hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-rgb-dark py-2 border-b border-gray-100"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                <a href="tel:+5562999971002" className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-gray-200 text-rgb-dark font-bold">
                  <Phone className="w-5 h-5" />
                  Ligar Agora
                </a>
                <a
                  href="https://wa.me/5562999971002?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20RGB%20Impertintas!"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-whatsapp text-white py-3 rounded-lg font-bold"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
