import { Clock, Mail, MapPinned, MessageCircle } from 'lucide-react';

export default function Location() {
  const currentHour = new Date().getHours();
  const currentDay = new Date().getDay();
  // Open 8:00 to 18:00, Monday (1) to Friday (5). Adjust if Saturday is open.
  const isOpen = currentDay >= 1 && currentDay <= 5 && currentHour >= 8 && currentHour < 18;

  return (
    <section id="contato" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-rgb-red font-bold tracking-wider uppercase text-sm mb-2 block">Onde Estamos</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-rgb-dark mb-4">Venha tomar um café com a gente</h2>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="p-8 lg:p-12 lg:w-[40%] bg-gray-50 flex flex-col justify-center">
            
            <div className="mb-10">
              <h3 className="font-display font-bold text-3xl text-rgb-dark mb-2">RGB Impertintas</h3>
              <p className="text-gray-600">Sua loja especialista em Goiânia.</p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-rgb-red">
                  <MapPinned className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-rgb-dark mb-1">Endereço</h4>
                  <p className="text-gray-600">Avenida Nazareth 1.623, Qd 75, Lote 02<br/>Jardim Guanabara, Goiânia-GO</p>
                  <a href="https://maps.app.goo.gl/6qUumXk81pT1ZgQ46" target="_blank" rel="noreferrer" className="text-rgb-blue font-bold text-sm inline-flex items-center gap-1 mt-2 hover:underline">
                    Ver no Google Maps
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-rgb-green relative">
                  <Clock className="w-5 h-5" />
                  {isOpen && <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>}
                </div>
                <div>
                  <h4 className="font-bold text-rgb-dark mb-1">Horário de Funcionamento</h4>
                  <p className="text-gray-600">Ter a Sex: 08:00 – 18:00<br/>Sab: 08:00 – 12:00</p>
                  <div className={`mt-2 inline-flex font-bold px-3 py-1 rounded-full text-xs ${isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {isOpen ? 'Aberto agora' : 'Fechado no momento'}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-rgb-blue">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-rgb-dark mb-1">E-mail</h4>
                  <a href="mailto:rgbimpertintas@gmail.com" className="text-gray-600 hover:text-rgb-blue transition-colors">rgbimpertintas@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <a href="https://wa.me/5562999971002" target="_blank" rel="noreferrer" className="w-full flex justify-center items-center gap-2 bg-whatsapp hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                <MessageCircle className="w-5 h-5" />
                Falar com consultor
              </a>
            </div>

          </div>

          {/* Map Side */}
          <div className="lg:w-[60%] min-h-[400px] bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-1000">
            <iframe 
              src="https://maps.google.com/maps?q=Av.%20Nazareth,%201623%20-%20Jardim%20Guanabara,%20Goi%C3%A2nia%20-%20GO&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa RGB Impertintas"
              className="absolute inset-0"
            ></iframe>
            {/* Custom overlay optional */}
          </div>

        </div>
      </div>
    </section>
  );
}
