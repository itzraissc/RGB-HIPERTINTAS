import { motion } from 'motion/react';
import { ArrowRight, Instagram, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-rgb-dark pt-24 pb-12 relative overflow-hidden text-gray-400 text-sm">
      
      {/* Decorative gradient background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rgb-red via-rgb-green to-rgb-blue"></div>
      
      {/* CTA before footer links */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1A2744] overflow-hidden to-[#0D1117] rounded-3xl p-10 lg:p-16 border border-white/10 shadow-2xl relative"
        >
          {/* Logo element faded in BG */}
          <div className="absolute -right-20 -top-20 opacity-5 pointer-events-none">
            <svg width="400" height="400" viewBox="0 0 100 100">
               <path d="M20,80 L20,30 L35,15 L35,80 Z" fill="#E8251A" />
               <path d="M40,80 L40,10 L55,10 L55,80 Z" fill="#27AE60" />
               <path d="M60,80 L60,40 L75,25 L75,80 Z" fill="#1565C0" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">Pronto para transformar seu ambiente?</h2>
              <p className="text-gray-300 text-lg">A RGB está aqui para ajudar. Fale com a gente agora mesmo e solicite um orçamento sem compromisso.</p>
            </div>
            <a href="https://wa.me/5562999971002" target="_blank" rel="noreferrer" className="shrink-0 flex items-center justify-center gap-2 bg-gradient-to-r from-rgb-blue to-blue-600 text-white px-8 py-5 rounded-full font-bold text-lg transition-all shadow-[0_0_40px_rgba(21,101,192,0.4)] hover:shadow-[0_0_60px_rgba(21,101,192,0.6)] hover:-translate-y-1 group">
              Enviar Mensagem <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 relative z-10">
        
        {/* Brand Col */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-2 group mb-6">
            <div className="flex items-end h-8 overflow-hidden">
              <div className="w-2.5 bg-rgb-red h-full rounded-t-sm"></div>
              <div className="w-2.5 bg-rgb-green h-4/5 rounded-t-sm mx-1"></div>
              <div className="w-2.5 bg-rgb-blue h-3/5 rounded-t-sm"></div>
            </div>
            <div className="flex flex-col ml-1">
              <span className="font-display font-bold text-xl tracking-tight leading-none text-white">RGB</span>
              <span className="text-[9px] font-bold tracking-widest uppercase leading-none mt-0.5 text-gray-400">Impertintas</span>
            </div>
          </div>
          <p className="max-w-xs mb-8 leading-relaxed">
            O nosso barato é vedar e colorir. Especialistas em tintas, impermeabilizantes e ferramentas em Goiânia.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://maps.app.goo.gl/6qUumXk81pT1ZgQ46" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white">
              <MapPin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="md:col-span-2">
          <h4 className="text-white font-bold mb-6">Empresa</h4>
          <ul className="flex flex-col gap-4">
            <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
            <li><a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a></li>
            <li><a href="#marcas" className="hover:text-white transition-colors">Marcas Parceiras</a></li>
            <li><a href="#contato" className="hover:text-white transition-colors">Contato</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white font-bold mb-6">Produtos</h4>
          <ul className="flex flex-col gap-4">
            <li><a href="#produtos" className="hover:text-white transition-colors">Catálogo</a></li>
            <li><a href="#categorias" className="hover:text-white transition-colors">Tintas</a></li>
            <li><a href="#categorias" className="hover:text-white transition-colors">Impermeabilizantes</a></li>
            <li><a href="#categorias" className="hover:text-white transition-colors">Ferramentas</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-white font-bold mb-6">Informações</h4>
          <ul className="flex flex-col gap-4">
            <li>(62) 99997-1002</li>
            <li>rgbimpertintas@gmail.com</li>
            <li>Seg - Sex: 08:00 às 18:00</li>
            <li>Sáb: 08:00 às 12:00</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} RGB Impertintas. Todos os direitos reservados.</p>
        <p>Desenvolvido com excelência em GO.</p>
      </div>

    </footer>
  );
}
