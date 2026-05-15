import { motion } from 'motion/react';
import { Target, Award, Umbrella, ThumbsUp, MapPin, Heart } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const reasons = [
  { icon: Target, title: "Atendimento consultivo personalizado", desc: "Ajudamos você a escolher o produto certo, sem empurrar o mais caro." },
  { icon: Award, title: "Marcas líderes do mercado", desc: "Trabalhamos com Luztol, Rhodopás e outras referências." },
  { icon: Umbrella, title: "Especialistas em impermeabilização", desc: "Soluções definitivas contra umidade e infiltrações." },
  { icon: ThumbsUp, title: "Preço justo, sem enganação", desc: "Orçamento transparente para você economizar com qualidade." },
  { icon: MapPin, title: "Localização privilegiada", desc: "Fácil acesso no Jardim Guanabara, Goiânia." },
  { icon: Heart, title: "Comprometimento e confiança", desc: "Uma empresa que nasceu para resolver o seu problema." },
];

function CountUp({ end, suffix = "", text }: { end: number, suffix?: string, text: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const startTime = performance.now();
      
      const updateCount = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing function (easeOutExpo)
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(ease * end));
        
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      };
      
      requestAnimationFrame(updateCount);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center p-4">
      <span className="font-display text-4xl lg:text-5xl font-bold text-rgb-blue mb-2">
        {count}{suffix}
      </span>
      <span className="text-sm font-bold text-gray-500 uppercase tracking-widest text-center">{text}</span>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="sobre" className="py-24 bg-gray-50 border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="order-2 lg:order-1">
            <span className="text-rgb-green font-bold tracking-wider uppercase text-sm mb-2 block">Diferencial RGB</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-rgb-dark mb-6">Prova social e compromisso com o seu projeto.</h2>
            <p className="text-gray-600 text-lg mb-10">
              Não somos apenas uma loja, somos seus parceiros na hora de construir ou reformar. Na RGB Impertintas, cada cliente recebe atenção de especialista.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 text-rgb-blue border border-gray-100">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-rgb-dark mb-1 leading-snug">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            {/* Abstract Graphic Element */}
            <div className="absolute inset-0 -m-8 sm:-m-12 bg-gradient-to-tr from-rgb-blue/10 via-rgb-green/10 to-rgb-red/10 rounded-full blur-3xl z-0"></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 bg-white rounded-3xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&w=1200&q=80" 
                alt="Equipe RGB Impertintas" 
                className="w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8">
                <blockquote className="text-white font-medium text-lg lg:text-xl leading-relaxed italic">
                  "O nosso barato é vedar e colorir. Entregamos muito mais que produtos, entregamos paz de espírito para sua obra."
                </blockquote>
              </div>
            </motion.div>

            {/* Counters */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative z-20 mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-wrap justify-around py-8"
            >
              <CountUp end={500} suffix="+" text="Produtos" />
              <div className="w-px bg-gray-200 hidden sm:block"></div>
              <CountUp end={20} suffix="+" text="Marcas" />
              <div className="w-px bg-gray-200 hidden sm:block"></div>
              <CountUp end={100} suffix="%" text="Dedicação" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
