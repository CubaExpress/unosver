import React from 'react';

export const Historia: React.FC = () => {
  const events = [
    { year: 1888, title: "El Origen", desc: "Comienza la tradición cervecera en la isla." },
    { year: 1950, title: "La Favorita", desc: "Cristal se convierte en la cerveza más popular de Cuba." },
    { year: 1990, title: "Líder de Mercado", desc: "Consolidación como la cerveza preferida de los cubanos." },
    { year: 2005, title: "Innovación", desc: "Se introducen nuevos formatos y variedades tropicales." },
    { year: 2024, title: "Única, Grande, Nuestra", desc: "Seguimos refrescando a Cuba con la misma pasión de siempre." }
  ];

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="relative h-96 w-full mb-20">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1595856452277-27b2c9305dfd?q=80&w=2070&auto=format&fit=crop" 
            alt="Historia Banner" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-bold text-cristal-green uppercase italic tracking-tighter drop-shadow-xl text-center px-4">
            Nuestra Historia
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-20">
        <div className="relative border-l-4 border-cristal-green/20 ml-6 md:ml-12 space-y-16">
          {events.map((event, i) => (
            <div key={i} className="relative pl-12 md:pl-16 group">
              {/* Dot */}
              <div className="absolute -left-[10px] top-2 w-5 h-5 bg-white border-4 border-cristal-green rounded-full group-hover:bg-cristal-yellow group-hover:border-cristal-yellow transition-colors duration-300 shadow-md"></div>
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-4">
                <span className="text-5xl font-bold text-cristal-green/40 group-hover:text-cristal-green transition-colors font-mono">
                  {event.year}
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 uppercase mb-2">{event.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{event.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};