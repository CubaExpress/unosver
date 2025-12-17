import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Beer } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { NavigationLink } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { toggleCart, cart } = useCart();
  const location = useLocation();

  const links: NavigationLink[] = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Campañas', path: '/campanias' },
    { name: 'Proceso', path: '/proceso' },
    { name: 'Historia', path: '/historia' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      className={`fixed w-full z-40 transition-all duration-500 border-b border-transparent ${
        scrolled 
          ? 'bg-cristal-green/95 backdrop-blur-md shadow-lg py-2 border-white/10' 
          : 'bg-gradient-to-b from-black/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center group">
            <NavLink to="/" className="flex items-center gap-3">
               <div className="bg-cristal-yellow text-cristal-darkGreen rounded-full p-2 h-10 w-10 flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  <Beer size={20} fill="currentColor" />
               </div>
               <div className="flex flex-col">
                 <span className="font-bold text-2xl tracking-tighter uppercase text-white leading-none">
                   Cristal
                 </span>
                 <span className="text-[10px] text-cristal-yellow font-bold uppercase tracking-[0.3em] leading-none ml-0.5">
                   Cuba
                 </span>
               </div>
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-full hover:bg-white/10 ${
                    isActive 
                      ? 'text-cristal-yellow' 
                      : 'text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-cristal-yellow transition-all duration-300 ${isActive ? 'w-4' : 'w-0'}`}></span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
             {/* Cart Button Desktop & Mobile */}
            <button 
              onClick={toggleCart}
              className="relative group bg-white/10 hover:bg-cristal-yellow hover:text-cristal-darkGreen text-white transition-all p-2.5 rounded-full backdrop-blur-sm"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-cristal-green">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>

             {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white hover:text-cristal-yellow focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute w-full bg-cristal-darkGreen/95 backdrop-blur-xl border-t border-white/10 shadow-xl transition-all duration-300 ease-in-out origin-top ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-base font-bold uppercase tracking-wider w-full text-center transition-colors ${
                  isActive
                    ? 'text-cristal-darkGreen bg-cristal-yellow'
                    : 'text-white hover:bg-white/10'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};