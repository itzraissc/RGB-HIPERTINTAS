import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, MessageCircle, PaintRoller } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="inicio" ref={containerRef} className="relative w-full h-[90vh] lg:h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-rgb-dark">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-rgb-dark/80 to-rgb-dark z-10"></div>
        {/* Placeholder image that reflects the store/paint idea */}
        <img 
          src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=2070&q=80" 
          alt="Loja de tintas RGB Impertintas" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dripping animations or abstract shapes could go here, for now using a clean modern look */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full blur-[100px] bg-rgb-red"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] rounded-full blur-[100px] bg-rgb-blue"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] rounded-full blur-[120px] bg-rgb-green"></div>
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 lg:px-8 mt-16 text-center lg:text-left flex flex-col lg:items-start items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-rgb-green animate-pulse"></span>
          <span className="text-sm font-semibold text-white tracking-wide">Aberta agora: 08h–18h</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1] tracking-tight max-w-4xl"
        >
          Cor. <span className="text-rgb-green">Vedação.</span> <span className="text-rgb-blue">Qualidade.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-2xl text-gray-300 mb-4 max-w-2xl font-medium"
        >
          A RGB Impertintas tem tudo que você precisa para transformar qualquer ambiente.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 text-sm text-gray-400 mb-10 mx-auto lg:mx-0"
        >
          Jardim Guanabara · Goiânia-GO
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a href="#produtos" className="group flex justify-center items-center gap-2 bg-rgb-blue hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-rgb hover:shadow-lg hover:-translate-y-1">
            <PaintRoller className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
            Ver Produtos
          </a>
          <a href="https://wa.me/5562999971002" target="_blank" rel="noreferrer" className="flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:border-whatsapp hover:text-whatsapp">
            <MessageCircle className="w-5 h-5" />
            Falar no WhatsApp
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-white/50 font-bold">Role para baixo</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-white/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
