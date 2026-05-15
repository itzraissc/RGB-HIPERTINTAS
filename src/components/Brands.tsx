import { motion } from 'motion/react';

// Using actual styled text or placeholders for brand logos since we don't have SVGs
const brands = [
  { name: "Luztol", class: "text-rgb-red font-display text-4xl uppercase tracking-tighter font-bold" },
  { name: "Rhodopás", class: "text-rgb-blue font-serif text-3xl font-black italic" },
  { name: "Vedacit", class: "text-yellow-500 font-sans text-3xl font-black uppercase tracking-widest" },
  { name: "Atlas", class: "text-red-700 font-sans text-3xl font-bold logo-style" },
  { name: "Suvinil", class: "text-orange-500 font-sans text-3xl font-bold" },
  { name: "Coral", class: "text-orange-400 font-sans text-3xl font-bold" },
];

export default function Brands() {
  return (
    <section className="py-20 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12 text-center">
        <h3 className="text-gray-500 font-bold uppercase tracking-widest text-sm">Trabalhamos com as melhores marcas do mercado</h3>
      </div>
      
      {/* Infinite scrolling ticker feel */}
      <div className="relative w-full overflow-hidden flex">
        {/* Gradients to fade edges */}
        <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex whitespace-nowrap min-w-max items-center"
        >
          {/* Set 1 */}
          <div className="flex gap-20 px-10 items-center justify-around w-max">
            {brands.map((brand, i) => (
              <div key={i} className={`grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-400 cursor-pointer ${brand.class}`}>
                {brand.name}
              </div>
            ))}
          </div>
          {/* Set 2 (Duplicate for seamless scroll) */}
          <div className="flex gap-20 px-10 items-center justify-around w-max">
            {brands.map((brand, i) => (
              <div key={`dup-${i}`} className={`grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-400 cursor-pointer ${brand.class}`}>
                {brand.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
