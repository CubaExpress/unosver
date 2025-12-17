import React from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { ShoppingCart, Plus, Filter } from 'lucide-react';

export const NuestraCerveza: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-cristal-green relative overflow-hidden text-white py-16 px-4 text-center mb-12">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-4">
            Shop Oficial
            </h1>
            <p className="text-xl max-w-2xl mx-auto opacity-90 font-light">
            Lleva el sabor de Cuba directamente a tu casa.
            </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        
        {/* Filters bar simulation */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
            <p className="text-gray-500 font-medium">{products.length} Productos disponibles</p>
            <button className="flex items-center gap-2 text-cristal-green font-bold hover:text-cristal-darkGreen">
                <Filter className="w-5 h-5" /> Filtrar
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="relative h-72 overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 mix-blend-multiply"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-cristal-darkGreen font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wide shadow-sm">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 uppercase italic">{product.name}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed min-h-[3rem]">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-3xl font-bold text-cristal-green">
                    ${product.price}
                  </span>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 bg-cristal-green text-white px-5 py-2.5 rounded-full font-bold hover:bg-cristal-yellow hover:text-cristal-darkGreen transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};