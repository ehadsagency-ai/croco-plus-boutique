import { a4 as head, $ as ensure_array_like, _ as attr_class, a1 as stringify } from "../../../chunks/index.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils2.js";
import { e as escape_html } from "../../../chunks/context.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/state.svelte.js";
import { a as getProductsByCategory, P as ProductCard } from "../../../chunks/products.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let selectedCategory = "all";
    let sortBy = "default";
    const categories = [
      { value: "all", label: "Tous" },
      { value: "homme", label: "Homme" },
      { value: "femme", label: "Femme" },
      { value: "enfant", label: "Enfant" }
    ];
    const sortOptions = [
      { value: "default", label: "Par défaut" },
      { value: "price-asc", label: "Prix croissant" },
      { value: "price-desc", label: "Prix décroissant" },
      { value: "new", label: "Nouveautés" }
    ];
    let filteredProducts = (() => {
      let result = getProductsByCategory();
      switch (sortBy) {
        case "price-asc":
          result = [...result].sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          result = [...result].sort((a, b) => b.price - a.price);
          break;
        case "new":
          result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
          break;
      }
      return result;
    })();
    const faqs = [
      {
        question: "Comment passer une commande ?",
        answer: "Ajoutez les articles souhaités à votre panier, puis procédez au paiement en suivant les étapes indiquées."
      },
      {
        question: "Quels moyens de paiement acceptez-vous ?",
        answer: "Nous acceptons les cartes bancaires (Visa, Mastercard, American Express), PayPal et le paiement en 3 fois sans frais."
      },
      {
        question: "Puis-je modifier ma commande ?",
        answer: "Vous pouvez modifier votre commande dans l'heure suivant sa validation en nous contactant par email."
      }
    ];
    let faqStates = faqs.map(() => false);
    head("ygjmv3", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Boutique | CROCO+</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Découvrez notre collection complète de vêtements pour homme, femme et enfant."/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-16 bg-lacoste-green"><div class="max-w-7xl mx-auto px-4 md:px-8"><div class="text-center"><h1 class="text-4xl md:text-5xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">Boutique</h1> <p class="text-white/90 max-w-2xl mx-auto">Explorez notre collection complète de vêtements pour homme, femme et enfant. 
        Des pièces élégantes et intemporelles pour toute la famille.</p></div></div></section> <section class="section-padding bg-white"><div class="container-custom"><div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-8 border-b border-gray-200"><div class="flex flex-wrap gap-2"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let category = each_array[$$index];
      $$renderer2.push(`<button${attr_class(`px-4 py-2 rounded-full text-sm font-medium transition-colors ${stringify(selectedCategory === category.value ? "bg-lacoste-green text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200")}`)}>${escape_html(category.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="flex items-center gap-4"><span class="text-gray-500 text-sm">${escape_html(filteredProducts.length)} produits</span> `);
    $$renderer2.select(
      {
        value: sortBy,
        class: "px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-lacoste-green"
      },
      ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(sortOptions);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let option = each_array_1[$$index_1];
          $$renderer3.option({ value: option.value }, ($$renderer4) => {
            $$renderer4.push(`${escape_html(option.label)}`);
          });
        }
        $$renderer3.push(`<!--]-->`);
      }
    );
    $$renderer2.push(`</div></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"><!--[-->`);
    const each_array_2 = ensure_array_like(filteredProducts);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let product = each_array_2[$$index_2];
      ProductCard($$renderer2, { product });
    }
    $$renderer2.push(`<!--]--></div> `);
    if (filteredProducts.length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="text-center py-16"><p class="text-gray-500">Aucun produit trouvé dans cette catégorie.</p></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div></section> <section class="py-12 bg-lacoste-cream"><div class="container-custom"><div class="text-center"><p class="text-gray-600 mb-6">Ils nous font confiance</p> <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16"><span class="text-2xl font-bold text-gray-300">VOGUE</span> <span class="text-2xl font-bold text-gray-300">ELLE</span> <span class="text-2xl font-bold text-gray-300">GQ</span> <span class="text-2xl font-bold text-gray-300">MARIE CLAIRE</span> <span class="text-2xl font-bold text-gray-300">L'OFFICIEL</span></div></div></div></section> <section class="section-padding bg-lacoste-green"><div class="container-custom text-center"><h2 class="text-3xl md:text-4xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">Restez informé des nouveautés</h2> <p class="text-white/90 max-w-2xl mx-auto mb-8">Inscrivez-vous à notre newsletter pour être le premier à découvrir nos nouvelles collections et offres exclusives.</p> <a href="/contact" class="inline-block bg-white text-lacoste-green px-8 py-4 font-semibold hover:bg-lacoste-cream transition-colors">Nous contacter</a></div></section> <section class="section-padding bg-white"><div class="container-custom"><div class="max-w-3xl mx-auto"><div class="text-center mb-12"><h2 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">Questions sur vos achats</h2> <p class="text-gray-600">Retrouvez les réponses aux questions les plus fréquentes.</p></div> <div class="space-y-4"><!--[-->`);
    const each_array_3 = ensure_array_like(faqs);
    for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
      let faq = each_array_3[i];
      $$renderer2.push(`<div class="bg-lacoste-cream rounded-lg overflow-hidden"><button class="w-full px-6 py-4 text-left flex items-center justify-between font-medium text-lacoste-dark hover:bg-lacoste-cream/80 transition-colors"><span>${escape_html(faq.question)}</span> <svg${attr_class(`w-5 h-5 transition-transform ${stringify(faqStates[i] ? "rotate-180" : "")}`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button> `);
      if (faqStates[i]) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div class="px-6 pb-4 text-gray-600">${escape_html(faq.answer)}</div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></div></section>`);
  });
}
export {
  _page as default
};
