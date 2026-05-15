import { useState } from 'react';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const categories = ['Todos', 'Tintas', 'Impermeabilizantes', 'Ferramentas'];

const products = [
  { id: 1, name: 'Tinta Acrílica Piso LUZTOL Premium', category: 'Tintas', brand: 'Luztol', image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Selador Acrílico RHODOPÁS 18L', category: 'Impermeabilizantes', brand: 'Rhodopás', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Tinta Acrílica Rende Mais LUZTOL', category: 'Tintas', brand: 'Luztol', image: 'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Pincéis e Rolos Profissionais', category: 'Ferramentas', brand: 'Diversas', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Manta Asfáltica VEDACIT', category: 'Impermeabilizantes', brand: 'Vedacit', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Fitas Crepe e Lixas', category: 'Ferramentas', brand: 'Diversas', image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&w=800&q=80' },
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filteredProducts = products.filter(p => activeFilter === 'Todos' || p.category === activeFilter);

  return (
    <section id="produtos" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <span className="text-rgb-blue font-bold tracking-wider uppercase text-sm mb-2 block">Nosso Catálogo</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-rgb-dark">Soluções Completas para a sua Obra</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeFilter === cat 
                  ? 'bg-rgb-dark text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative"
              >
                {/* Colored top border effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rgb-red via-rgb-green to-rgb-blue opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                
                <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center p-6">
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    loading="lazy"
                    className="object-cover w-full h-full rounded-xl mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {product.brand}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col grow">
                  <span className="text-xs font-bold text-rgb-blue mb-1 uppercase tracking-wider">{product.category}</span>
                  <h3 className="font-bold text-lg text-rgb-dark mb-4 leading-tight group-hover:text-rgb-blue transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <a href={`https://wa.me/5562999971002?text=Ol%C3%A1%2C%20queria%20consultar%20o%20pre%C3%A7o%20de%3A%20${encodeURIComponent(product.name)}`} target="_blank" rel="noreferrer" className="flex items-center justify-between text-sm font-bold text-gray-600 group-hover:text-rgb-dark transition-colors">
                      <span className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4" />
                        Consultar Preço
                      </span>
                      <ChevronRight className="w-4 h-4 ml-2 rtl:rotate-180 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all text-rgb-blue" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 text-center">
          <a href="https://wa.me/5562999971002?text=Ol%C3%A1%2C%20gostaria%20de%20ver%20o%20cat%C3%A1logo%20completo!" target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-gray-[0D1117] hover:bg-black text-white px-8 py-4 rounded-full font-bold transition-all hover:px-10">
            Ver Catálogo Completo <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
