import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111] text-white pt-16 pb-8 border-t-4 border-cristal-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold italic mb-4 text-cristal-green uppercase">CRISTAL</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Única, Grande, Nuestra. La cerveza preferida de Cuba.
              Disfruta con responsabilidad.
            </p>
          </div>

          <div>
            <h4 className="text-cristal-yellow font-bold uppercase tracking-wider mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-cristal-green transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-cristal-green transition-colors">Shop</Link></li>
              <li><Link to="/campanias" className="hover:text-cristal-green transition-colors">Campañas</Link></li>
              <li><Link to="/historia" className="hover:text-cristal-green transition-colors">Historia</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cristal-yellow font-bold uppercase tracking-wider mb-4">Legales</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><span className="cursor-pointer hover:text-cristal-green transition-colors">Términos y Condiciones</span></li>
              <li><span className="cursor-pointer hover:text-cristal-green transition-colors">Política de Privacidad</span></li>
              <li><span className="cursor-pointer hover:text-cristal-green transition-colors">Consumo Responsable</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cristal-yellow font-bold uppercase tracking-wider mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors transform hover:scale-110"><Facebook className="w-6 h-6"/></a>
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors transform hover:scale-110"><Instagram className="w-6 h-6"/></a>
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors transform hover:scale-110"><Twitter className="w-6 h-6"/></a>
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors transform hover:scale-110"><Youtube className="w-6 h-6"/></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Cervecería Cuba. Todos los derechos reservados.</p>
          <p className="mt-2">Bebe con moderación. Prohibida su venta a menores de 18 años.</p>
        </div>
      </div>
    </footer>
  );
};