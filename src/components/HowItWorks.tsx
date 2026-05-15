import { motion } from 'motion/react';
import { MessageSquare, Pickaxe, Truck, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    num: "01",
    icon: MessageSquare,
    title: "Você nos conta o projeto",
    desc: "Mande uma mensagem pelo WhatsApp ou venha à loja. Vamos entender sua necessidade real.",
    color: "text-rgb-red"
  },
  {
    num: "02",
    icon: Pickaxe,
    title: "A gente indica o ideal",
    desc: "Apresentamos as melhores opções de tintas e impermeabilizantes com o melhor custo-benefício.",
    color: "text-rgb-blue"
  },
  {
    num: "03",
    icon: Truck,
    title: "Retirada ou Entrega",
    desc: "Você passa na loja no Jardim Guanabara ou combinamos a entrega direto na sua obra.",
    color: "text-rgb-green"
  },
  {
    num: "04",
    icon: CheckCircle2,
    title: "Resultado garantido",
    desc: "Sua obra protegida e colorida. Sem dores de cabeça e com o acabamento profissional.",
    color: "text-rgb-dark"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-rgb-blue font-bold tracking-wider uppercase text-sm mb-2 block">Processo Simples</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-rgb-dark mb-4">Como funciona comprar com a gente</h2>
          <p className="text-gray-600 text-lg">Descomplicamos a sua obra do início ao fim.</p>
        </div>

        <div className="relative">
          {/* Connecting Line Desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-rgb-red via-rgb-blue to-rgb-green opacity-20"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-10 relative">
                    <div className="relative mb-6">
                      <div className="w-24 h-24 sm:w-[120px] sm:h-[120px] rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-white group-hover:border-gray-50 transition-colors z-10 relative">
                        <Icon className={`w-10 h-10 sm:w-12 sm:h-12 ${step.color} transform group-hover:scale-110 transition-transform`} />
                      </div>
                      <div className={`absolute -top-4 -right-4 font-display font-bold text-5xl sm:text-6xl ${step.color} opacity-20`}>
                        {step.num}
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-xl text-rgb-dark mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
