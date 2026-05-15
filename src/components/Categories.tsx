import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const cats = [
  {
    title: "Tintas",
    subtitle: "Do fosco ao brilhante, para qualquer superfície",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1000&q=80",
    className: "md:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto h-full",
    color: "group-hover:bg-rgb-red/80",
    slug: "tintas"
  },
  {
    title: "Impermeabilizantes",
    subtitle: "Proteja sua obra do zero",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
    className: "md:col-span-1 aspect-[4/3]",
    color: "group-hover:bg-rgb-blue/80",
    slug: "impermeabilizantes"
  },
  {
    title: "Ferramentas",
    subtitle: "Tudo para um acabamento perfeito",
    image: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&w=1000&q=80",
    className: "md:col-span-1 aspect-[4/3]",
    color: "group-hover:bg-rgb-green/80",
    slug: "ferramentas"
  }
];

export default function Categories() {
  return (
    <section id="categorias" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-rgb-dark mb-4">Descubra nosso portfólio</h2>
          <p className="text-gray-600 text-lg">Soluções profissionais para colorir e proteger o seu patrimônio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:grid-rows-2 lg:h-[600px]">
          {cats.map((cat, i) => (
            <motion.a
              href={`#${cat.slug}`}
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`group relative rounded-3xl overflow-hidden block ${cat.className}`}
            >
              <div className="absolute inset-0 bg-gray-200">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
              
              {/* Neutral Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500"></div>
              
              {/* Color Overlay on Hover */}
              <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${cat.color} mix-blend-multiply`}></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display text-3xl font-bold text-white mb-2">{cat.title}</h3>
                  <p className="text-white/90 font-medium mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{cat.subtitle}</p>
                  
                  <div className="inline-flex items-center gap-2 text-white font-bold text-sm bg-white/20 backdrop-blur-md px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    Ver produtos <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
