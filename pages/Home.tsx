import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?q=80&w=2071&auto=format&fit=crop" 
            alt="Amigos tomando cerveza" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cristal-green/90 via-cristal-green/40 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-8xl font-bold text-white uppercase italic tracking-tighter mb-4 drop-shadow-lg animate-fade-in-up">
            Única, Grande,<br/> <span className="text-cristal-yellow">Nuestra</span>
          </h1>
          <p className="text-xl md:text-2xl text-white font-light mb-8 max-w-2xl drop-shadow-md">
            El sabor que nos une. Refrescante, auténtica y cubana.
          </p>
          <Link 
            to="/shop"
            className="group bg-cristal-yellow text-cristal-darkGreen px-8 py-4 rounded-full font-bold text-lg uppercase tracking-wider hover:bg-white transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-xl"
          >
            Ir al Shop
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-cristal-yellow rounded-lg transform translate-x-3 translate-y-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=2070&auto=format&fit=crop" 
              alt="Cerveza sirviendose" 
              className="relative rounded-lg shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 z-10"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl font-bold text-cristal-green uppercase italic">La Frescura de Cuba</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              En cada botella de Cristal hay una historia de tradición y calidad. Seleccionamos los mejores ingredientes naturales para entregarte esa frescura única que nos caracteriza en la isla.
            </p>
            <div className="flex gap-4">
              <div className="flex flex-col items-center p-4 bg-white rounded shadow-sm border border-gray-100 flex-1">
                <Star className="text-cristal-yellow w-8 h-8 mb-2" fill="currentColor"/>
                <span className="font-bold text-gray-800">Calidad</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded shadow-sm border border-gray-100 flex-1">
                <MapPin className="text-cristal-red w-8 h-8 mb-2" />
                <span className="font-bold text-gray-800">Origen Cubano</span>
              </div>
            </div>
            <Link to="/proceso" className="inline-block text-cristal-green font-bold border-b-2 border-cristal-green hover:text-cristal-yellow hover:border-cristal-yellow transition-colors mt-4">
              Conoce nuestro proceso &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Campaign Banner */}
      <section className="relative py-32 bg-cristal-darkGreen overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Decorative circle */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-cristal-green rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white uppercase italic mb-8">
            Campañas <span className="text-cristal-yellow">Históricas</span>
          </h2>
          <p className="text-white text-xl mb-10 max-w-3xl mx-auto font-light">
            Hemos estado presentes en los momentos más importantes de Cuba. Revive nuestros mejores comerciales.
          </p>
          <Link to="/campanias" className="inline-flex items-center gap-2 border-2 border-white text-white px-10 py-3 rounded-full font-bold uppercase hover:bg-white hover:text-cristal-green transition-all duration-300">
            Ver Campañas <ArrowRight className="w-5 h-5"/>
          </Link>
        </div>
      </section>
    </div>
  );
};