export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'homme' | 'femme' | 'enfant';
  description: string;
  colors: string[];
  sizes: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Polo Classic Fit",
    price: 95,
    image: "/images/ksTrtKA78eBg.jpg",
    category: "homme",
    description: "Le polo iconique en petit piqué de coton. Coupe classique avec col côtelé et logo brodé.",
    colors: ["Blanc", "Vert", "Marine"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true
  },
  {
    id: 2,
    name: "Polo Terry Roland-Garros",
    price: 145,
    originalPrice: 165,
    image: "/images/ePZp9dy8CVU1.jpg",
    category: "homme",
    description: "Polo en éponge de coton, édition spéciale Roland-Garros. Confort et style sportif.",
    colors: ["Vert"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true
  },
  {
    id: 3,
    name: "Polo Slim Fit Femme",
    price: 89,
    image: "/images/EtcfXrS7ZrMF.jpg",
    category: "femme",
    description: "Polo ajusté pour femme en petit piqué stretch. Élégance intemporelle.",
    colors: ["Gris", "Rose", "Blanc"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isBestSeller: true
  },
  {
    id: 4,
    name: "Sweatshirt Crocodile",
    price: 175,
    image: "/images/XBQsYUAvFsgQ.jpg",
    category: "femme",
    description: "Sweatshirt en coton avec grand crocodile brodé. Style décontracté et moderne.",
    colors: ["Crème", "Vert"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true
  },
  {
    id: 5,
    name: "Polo Made in France",
    price: 125,
    image: "/images/50rRB5vShaGL.webp",
    category: "homme",
    description: "Polo premium fabriqué en France. Qualité exceptionnelle et savoir-faire artisanal.",
    colors: ["Marine", "Bordeaux", "Vert"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 6,
    name: "Ensemble Runway",
    price: 295,
    image: "/images/QfsZ7xZyQWob.jpg",
    category: "femme",
    description: "Ensemble de la collection défilé. Coupe moderne et détails raffinés.",
    colors: ["Vert"],
    sizes: ["34", "36", "38", "40", "42"]
  },
  {
    id: 7,
    name: "Polo Enfant Classic",
    price: 55,
    image: "/images/hLuKSjZ53b21.png",
    category: "enfant",
    description: "Le polo classique adapté aux enfants. Confort et durabilité pour les petits.",
    colors: ["Blanc", "Bleu", "Rose"],
    sizes: ["4A", "6A", "8A", "10A", "12A"],
    isBestSeller: true
  },
  {
    id: 8,
    name: "Polo Turquoise Enfant",
    price: 59,
    image: "/images/iUSyTmGjlibt.jpg",
    category: "enfant",
    description: "Polo coloré pour enfant en coton piqué. Parfait pour toutes les occasions.",
    colors: ["Turquoise", "Jaune", "Orange"],
    sizes: ["4A", "6A", "8A", "10A", "12A"],
    isNew: true
  },
  {
    id: 9,
    name: "Polo Marine Enfant",
    price: 65,
    image: "/images/7cm191NzGPL2.jpg",
    category: "enfant",
    description: "Polo élégant en bleu marine pour enfant. Style intemporel pour les jeunes.",
    colors: ["Marine", "Blanc"],
    sizes: ["4A", "6A", "8A", "10A", "12A", "14A"]
  },
  {
    id: 10,
    name: "Collection Printemps",
    price: 185,
    image: "/images/8wLC9w5A1Jc4.jpg",
    category: "femme",
    description: "Pièce de la collection printemps. Design contemporain et couleurs fraîches.",
    colors: ["Multicolore"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 11,
    name: "Édition Limitée SS21",
    price: 165,
    image: "/images/1KeJrZnoP76W.jpg",
    category: "femme",
    description: "Polo édition limitée de la collection SS21. Pièce exclusive et recherchée.",
    colors: ["Blanc cassé"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true
  },
  {
    id: 12,
    name: "Polo Heritage Femme",
    price: 110,
    image: "/images/ksTrtKA78eBg.jpg",
    category: "femme",
    description: "Polo inspiré des archives de la maison. Coupe moderne, esprit vintage.",
    colors: ["Blanc", "Marine"],
    sizes: ["XS", "S", "M", "L", "XL"]
  }
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isBestSeller || p.isNew).slice(0, 4);
};
