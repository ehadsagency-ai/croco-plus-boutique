import { a0 as attr, a1 as stringify, $ as ensure_array_like } from "./index.js";
import { e as escape_html } from "./context.js";
function ProductCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { product } = $$props;
    $$renderer2.push(`<a${attr("href", `/produit/${stringify(product.id)}`)} class="group block"><div class="relative overflow-hidden bg-lacoste-cream rounded-lg aspect-[3/4]"><img${attr("src", product.image)}${attr("alt", product.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/> `);
    if (product.isNew) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="absolute top-3 left-3 bg-lacoste-green text-white text-xs font-medium px-3 py-1 rounded-full">Nouveau</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (product.isBestSeller) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="absolute top-3 left-3 bg-lacoste-gold text-white text-xs font-medium px-3 py-1 rounded-full">Best-seller</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (product.originalPrice) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="absolute top-3 right-3 bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-full">-${escape_html(Math.round((1 - product.price / product.originalPrice) * 100))}%</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"><button class="w-full bg-white text-lacoste-dark py-2 font-medium hover:bg-lacoste-green hover:text-white transition-colors">Voir le produit</button></div></div> <div class="mt-4"><p class="text-xs text-gray-500 uppercase tracking-wider mb-1">${escape_html(product.category)}</p> <h3 class="font-medium text-lacoste-dark group-hover:text-lacoste-green transition-colors">${escape_html(product.name)}</h3> <div class="flex items-center gap-2 mt-2"><span class="font-semibold text-lacoste-dark">${escape_html(product.price)} €</span> `);
    if (product.originalPrice) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="text-sm text-gray-400 line-through">${escape_html(product.originalPrice)} €</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="flex gap-1 mt-2"><!--[-->`);
    const each_array = ensure_array_like(product.colors.slice(0, 3));
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let color = each_array[$$index];
      $$renderer2.push(`<span class="text-xs text-gray-500">${escape_html(color)}</span> `);
      if (product.colors.indexOf(color) < Math.min(product.colors.length, 3) - 1) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<span class="text-xs text-gray-300">•</span>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--> `);
    if (product.colors.length > 3) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="text-xs text-gray-500">+${escape_html(product.colors.length - 3)}</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div></div></a>`);
  });
}
const products = [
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
const getProductById = (id) => {
  return products.find((p) => p.id === id);
};
const getProductsByCategory = (category) => {
  return products;
};
const getFeaturedProducts = () => {
  return products.filter((p) => p.isBestSeller || p.isNew).slice(0, 4);
};
export {
  ProductCard as P,
  getProductsByCategory as a,
  getProductById as b,
  getFeaturedProducts as g,
  products as p
};
