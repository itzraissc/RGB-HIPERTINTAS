import { useState } from 'react';
import { Calculator as CalcIcon, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Calculator() {
  const [isOpen, setIsOpen] = useState(false);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [surface, setSurface] = useState('lisa');
  const [coats, setCoats] = useState('2');
  const [result, setResult] = useState<number | null>(null);

  const calculatePaint = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(width);
    const h = parseFloat(height);
    if (isNaN(w) || isNaN(h)) return;

    const area = w * h;
    const c = parseInt(coats);
    
    // Rendimento médio por litro e demão (simplificado: ex 10m² / L / demão para lisa)
    let yieldPerLiter = 10; 
    if (surface === 'textura') yieldPerLiter = 6;
    if (surface === 'piso') yieldPerLiter = 8;
    
    const totalLiters = (area * c) / yieldPerLiter;
    setResult(Math.ceil(totalLiters * 10) / 10); // Redondar para 1 casa decimal
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 lg:bottom-6 lg:left-6 lg:right-auto font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-full mb-4 right-0 lg:left-0 lg:right-auto bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 w-[320px] origin-bottom-right lg:origin-bottom-left"
          >
            <div className="flex items-center gap-2 mb-4 text-rgb-blue">
              <Droplets className="w-5 h-5" />
              <h3 className="font-bold text-lg text-rgb-dark">Calculadora de Tinta</h3>
            </div>
            
            <form onSubmit={calculatePaint} className="flex flex-col gap-3">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs font-bold text-gray-500 mb-1 block">Largura (m)</label>
                  <input type="number" step="0.1" min="0" value={width} onChange={e => setWidth(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-rgb-blue focus:ring-1 focus:ring-rgb-blue transition-all" placeholder="Ex: 4" />
                </div>
                <div className="flex-1">
                  <label className="text-xs font-bold text-gray-500 mb-1 block">Altura (m)</label>
                  <input type="number" step="0.1" min="0" value={height} onChange={e => setHeight(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-rgb-blue focus:ring-1 focus:ring-rgb-blue transition-all" placeholder="Ex: 3" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Superfície</label>
                <select value={surface} onChange={e => setSurface(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-rgb-blue focus:ring-1 focus:ring-rgb-blue transition-all">
                  <option value="lisa">Parede Lisa (Reboco Novo/Massa)</option>
                  <option value="textura">Superfície Rústica / Textura</option>
                  <option value="piso">Piso de Cimento</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Número de Demãos</label>
                <select value={coats} onChange={e => setCoats(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-rgb-blue focus:ring-1 focus:ring-rgb-blue transition-all">
                  <option value="1">1 Demão</option>
                  <option value="2">2 Demãos</option>
                  <option value="3">3 Demãos</option>
                </select>
              </div>

              <button type="submit" className="mt-2 w-full bg-rgb-dark hover:bg-black text-white font-bold py-2.5 rounded-lg transition-colors">
                Calcular
              </button>
            </form>

            <AnimatePresence>
              {result !== null && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t border-gray-100"
                >
                  <p className="text-sm text-gray-600 mb-2">Você vai precisar de aproximadamente:</p>
                  <p className="text-2xl font-display font-bold text-rgb-blue">{result} Litros <span className="text-sm text-gray-500 font-sans font-normal">de tinta</span></p>
                  <a href={`https://wa.me/5562999971002?text=Ol%C3%A1%2C%20fiz%20o%20c%C3%A1lculo%20no%20site%20e%20preciso%20de%20%7E${result}L%20de%20tinta.%20Pode%20me%20ajudar%3F`} target="_blank" rel="noreferrer" className="block text-center mt-3 text-sm text-whatsapp hover:text-green-600 font-bold transition-colors">
                    Consultar pelo WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-white text-rgb-blue hover:text-white border-2 border-rgb-blue hover:bg-rgb-blue rounded-full shadow-lg flex items-center justify-center transition-all group"
        aria-label="Calculadora de Tinta"
      >
        <CalcIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>
    </div>
  );
}
