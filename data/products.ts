import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Cristal Lager",
    description: "La clásica. Refrescante y equilibrada, perfecta para el calor de la isla.",
    price: 150, // Ajustado a un precio hipotético en moneda local o USD relativo
    image: "https://images.unsplash.com/photo-1618183479302-1e0aa382c36b?q=80&w=1974&auto=format&fit=crop",
    category: "Lager"
  },
  {
    id: 2,
    name: "Cristal Cero",
    description: "Todo el sabor de Cristal, pero con 0.0% alcohol. Disfruta sin restricciones en el Malecón.",
    price: 120,
    image: "https://images.unsplash.com/photo-1606758661706-53856b3b0d2d?q=80&w=1974&auto=format&fit=crop",
    category: "Sin Alcohol"
  },
  {
    id: 3,
    name: "Cristal Orígenes",
    description: "Una receta especial con toques tropicales y notas de caña.",
    price: 180,
    image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?q=80&w=2070&auto=format&fit=crop",
    category: "Premium"
  },
  {
    id: 4,
    name: "Cristal Light",
    description: "Menos calorías, misma frescura. Ideal para disfrutar ligero.",
    price: 150,
    image: "https://images.unsplash.com/photo-1575494328203-3162788e89f5?q=80&w=1974&auto=format&fit=crop",
    category: "Light"
  },
  {
    id: 5,
    name: "Pack Fiesta (24u)",
    description: "Pack de 24 latas Cristal Lager 350cc. Para compartir con toda la gente.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1623592862088-750f58d042f9?q=80&w=2070&auto=format&fit=crop",
    category: "Packs"
  },
  {
    id: 6,
    name: "Edición Aniversario",
    description: "Botella de colección celebrando nuestra historia en Cuba.",
    price: 250,
    image: "https://images.unsplash.com/photo-1571505676774-63305ee8a867?q=80&w=2070&auto=format&fit=crop",
    category: "Edición Limitada"
  }
];