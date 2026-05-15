import { PaintBucket, ShieldCheck, Wrench, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

const highlights = [
  {
    icon: PaintBucket,
    title: "Tintas das melhores marcas",
    color: "text-rgb-red",
    bg: "bg-red-50"
  },
  {
    icon: ShieldCheck,
    title: "Impermeabilizantes profissionais",
    color: "text-rgb-blue",
    bg: "bg-blue-50"
  },
  {
    icon: Wrench,
    title: "Ferramentas e acessórios",
    color: "text-rgb-green",
    bg: "bg-green-50"
  },
  {
    icon: MapPin,
    title: "Entrega em Goiânia e região",
    color: "text-rgb-dark",
    bg: "bg-gray-100"
  }
];

export default function Highlights() {
  return (
    <section className="w-full bg-white relative z-30 -mt-6 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-4 group cursor-default"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.bg} transition-transform group-hover:scale-110`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-bold text-rgb-dark leading-tight group-hover:text-rgb-blue transition-colors">
                  {item.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
