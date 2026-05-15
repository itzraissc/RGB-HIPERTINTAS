import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Carlos Eduardo",
    role: "Empreiteiro",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    text: "Compro as mantas e os seladores aqui. O atendimento é rápido e o preço é bem mais justo que nos grandes home centers. Ganho tempo e economizo na obra."
  },
  {
    name: "Mariana Silva",
    role: "Arquiteta",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    text: "Indiquei a RGB para um cliente e a experiência foi ótima. Acharam a cor exata que precisávamos e entregaram super rápido lá no canteiro."
  },
  {
    name: "Roberto Gomes",
    role: "Cliente / Reforma",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    text: "Fui reformar a garagem e tava perdido. O pessoal da RGB me orientou certinho sobre qual tinta pra piso usar. Resultado ficou excelente."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-rgb-dark to-[#1A2744] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Clientes satisfeitos em Goiânia e região</h2>
          <p className="text-gray-400 text-lg">A confiança se constrói com resultados. Veja quem aprova nosso trabalho.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {testimonials.map((test, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shrink-0 w-[85vw] md:w-auto snap-center flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <blockquote className="text-gray-300 mb-8 grow italic">
                "{test.text}"
              </blockquote>
              
              <div className="flex items-center gap-4 mt-auto">
                <img src={test.image} alt={test.name} className="w-12 h-12 rounded-full object-cover border-2 border-rgb-blue" loading="lazy" />
                <div>
                  <h4 className="font-bold text-white">{test.name}</h4>
                  <p className="text-sm text-gray-400">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
