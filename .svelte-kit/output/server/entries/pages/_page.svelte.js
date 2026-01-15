import { a4 as head, $ as ensure_array_like, a0 as attr, _ as attr_class, a1 as stringify } from "../../chunks/index.js";
import { g as getFeaturedProducts, P as ProductCard } from "../../chunks/products.js";
import { g as getRecentPosts } from "../../chunks/blog.js";
import { e as escape_html } from "../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const featuredProducts = getFeaturedProducts();
    getRecentPosts(3);
    const collections = [
      {
        title: "Homme",
        image: "/images/50rRB5vShaGL.webp",
        href: "/boutique?category=homme",
        description: "Élégance masculine"
      },
      {
        title: "Femme",
        image: "/images/EtcfXrS7ZrMF.jpg",
        href: "/boutique?category=femme",
        description: "Style raffiné"
      },
      {
        title: "Enfant",
        image: "/images/7cm191NzGPL2.jpg",
        href: "/boutique?category=enfant",
        description: "Confort et qualité"
      }
    ];
    const benefits = [
      {
        icon: "✓",
        title: "Style Authentique",
        description: "Des pièces iconiques qui traversent le temps"
      },
      {
        icon: "★",
        title: "Qualité Premium",
        description: "Matières nobles et finitions soignées"
      },
      {
        icon: "↩",
        title: "Retours Faciles",
        description: "30 jours pour changer d'avis"
      },
      {
        icon: "⚡",
        title: "Livraison Rapide",
        description: "Expédition sous 24-48h"
      }
    ];
    const faqs = [
      {
        question: "Quels sont les délais de livraison ?",
        answer: "La livraison standard est effectuée sous 3-5 jours ouvrés. La livraison express est disponible sous 24-48h.",
        open: false
      },
      {
        question: "Comment effectuer un retour ?",
        answer: "Vous disposez de 30 jours pour retourner votre commande. Connectez-vous à votre compte pour générer une étiquette de retour gratuite.",
        open: false
      },
      {
        question: "Comment choisir ma taille ?",
        answer: "Consultez notre guide des tailles disponible sur chaque page produit. En cas de doute, n'hésitez pas à nous contacter.",
        open: false
      },
      {
        question: "Les produits sont-ils garantis ?",
        answer: "Tous nos produits bénéficient d'une garantie de 2 ans contre les défauts de fabrication.",
        open: false
      }
    ];
    const testimonials = [
      {
        name: "Sophie M.",
        text: "Qualité exceptionnelle ! Le polo que j'ai commandé est parfait, la coupe est impeccable.",
        rating: 5
      },
      {
        name: "Thomas L.",
        text: "Service client au top et livraison rapide. Je recommande vivement cette boutique.",
        rating: 5
      },
      {
        name: "Marie D.",
        text: "Des vêtements qui durent dans le temps. Mon fils adore ses polos pour l'école.",
        rating: 5
      }
    ];
    let faqStates = faqs.map(() => false);
    let email = "";
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>CROCO+ | Boutique en ligne - Homme, Femme, Enfant</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Découvrez notre collection de vêtements élégants pour homme, femme et enfant. Qualité premium et style intemporel."/>`);
    });
    $$renderer2.push(`<section class="relative h-screen min-h-[600px] flex items-center justify-center pt-20"><div class="absolute inset-0 z-0"><img src="/images/QfsZ7xZyQWob.jpg" alt="Collection CROCO+" class="w-full h-full object-cover"/> <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div></div> <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full"><div class="max-w-2xl"><div class="flex items-center gap-3 mb-6"><div class="w-12 h-12 bg-white rounded-full flex items-center justify-center"><svg class="w-8 h-8 text-lacoste-green" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path></svg></div> <span class="text-white text-3xl font-bold" style="font-family: 'Playfair Display', serif;">CROCO+</span></div> <h1 class="text-4xl md:text-6xl font-bold text-white mb-6" style="font-family: 'Playfair Display', serif;">L'Élégance<br/>Intemporelle</h1> <p class="text-xl text-white/90 mb-8">Découvrez nos collections homme, femme et enfant. Des pièces iconiques alliant style et qualité premium.</p> <div class="flex flex-wrap gap-4"><a href="/boutique" class="btn-primary">Découvrir la boutique</a> <a href="#collections" class="btn-secondary border-white text-white hover:bg-white hover:text-lacoste-dark">Voir les collections</a></div></div></div> <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"><a href="#collections" class="flex flex-col items-center text-white/80 hover:text-white transition-colors"><span class="text-sm mb-2">Défiler</span> <svg class="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg></a></div></section> <section id="collections" class="section-padding bg-white"><div class="container-custom"><div class="text-center mb-12"><h2 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">Nos Collections</h2> <p class="text-gray-600 max-w-2xl mx-auto">Explorez nos univers homme, femme et enfant. Des pièces soigneusement sélectionnées pour chaque membre de la famille.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-6"><!--[-->`);
    const each_array = ensure_array_like(collections);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let collection = each_array[$$index];
      $$renderer2.push(`<a${attr("href", collection.href)} class="group relative overflow-hidden rounded-xl aspect-[3/4]"><img${attr("src", collection.image)}${attr("alt", collection.title)} class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/> <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div> <div class="absolute inset-x-0 bottom-0 p-6"><p class="text-white/80 text-sm mb-1">${escape_html(collection.description)}</p> <h3 class="text-2xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">${escape_html(collection.title)}</h3> <span class="inline-flex items-center text-white font-medium group-hover:gap-3 gap-2 transition-all">Découvrir <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></span></div></a>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section class="section-padding bg-lacoste-cream"><div class="container-custom"><div class="flex flex-col md:flex-row md:items-end justify-between mb-12"><div><h2 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">Produits Phares</h2> <p class="text-gray-600 max-w-xl">Nos best-sellers et nouveautés sélectionnés pour vous.</p></div> <a href="/boutique" class="mt-4 md:mt-0 inline-flex items-center text-lacoste-green font-medium hover:gap-3 gap-2 transition-all">Voir tout <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
    const each_array_1 = ensure_array_like(featuredProducts);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let product = each_array_1[$$index_1];
      ProductCard($$renderer2, { product });
    }
    $$renderer2.push(`<!--]--></div></div></section> <section class="section-padding bg-white"><div class="container-custom"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"><!--[-->`);
    const each_array_2 = ensure_array_like(benefits);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let benefit = each_array_2[$$index_2];
      $$renderer2.push(`<div class="text-center p-6"><div class="w-16 h-16 bg-lacoste-cream rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-lacoste-green">${escape_html(benefit.icon)}</div> <h3 class="text-lg font-semibold text-lacoste-dark mb-2">${escape_html(benefit.title)}</h3> <p class="text-gray-600">${escape_html(benefit.description)}</p></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section class="section-padding bg-lacoste-cream"><div class="container-custom"><div class="max-w-3xl mx-auto"><div class="text-center mb-12"><h2 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">Questions Fréquentes</h2> <p class="text-gray-600">Tout ce que vous devez savoir sur nos services.</p></div> <div class="space-y-4"><!--[-->`);
    const each_array_3 = ensure_array_like(faqs);
    for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
      let faq = each_array_3[i];
      $$renderer2.push(`<div class="bg-white rounded-lg overflow-hidden"><button class="w-full px-6 py-4 text-left flex items-center justify-between font-medium text-lacoste-dark hover:bg-gray-50 transition-colors"><span>${escape_html(faq.question)}</span> <svg${attr_class(`w-5 h-5 transition-transform ${stringify(faqStates[i] ? "rotate-180" : "")}`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button> `);
      if (faqStates[i]) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div class="px-6 pb-4 text-gray-600">${escape_html(faq.answer)}</div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></div></section> <section class="section-padding bg-white"><div class="container-custom"><div class="text-center mb-12"><h2 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">Ce que disent nos clients</h2> <p class="text-gray-600 max-w-2xl mx-auto">Découvrez les témoignages de notre communauté.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8"><!--[-->`);
    const each_array_4 = ensure_array_like(testimonials);
    for (let $$index_5 = 0, $$length = each_array_4.length; $$index_5 < $$length; $$index_5++) {
      let testimonial = each_array_4[$$index_5];
      $$renderer2.push(`<div class="bg-lacoste-cream p-8 rounded-xl"><div class="flex gap-1 mb-4"><!--[-->`);
      const each_array_5 = ensure_array_like(Array(testimonial.rating));
      for (let $$index_4 = 0, $$length2 = each_array_5.length; $$index_4 < $$length2; $$index_4++) {
        each_array_5[$$index_4];
        $$renderer2.push(`<svg class="w-5 h-5 text-lacoste-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
      }
      $$renderer2.push(`<!--]--></div> <p class="text-gray-700 mb-4 italic">"${escape_html(testimonial.text)}"</p> <p class="font-semibold text-lacoste-dark">${escape_html(testimonial.name)}</p></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section class="section-padding bg-lacoste-green"><div class="container-custom text-center"><h2 class="text-3xl md:text-4xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">Rejoignez l'univers CROCO+</h2> <p class="text-white/90 max-w-2xl mx-auto mb-8">Explorez notre boutique complète et découvrez des pièces qui feront la différence dans votre garde-robe.</p> <a href="/boutique" class="inline-block bg-white text-lacoste-green px-8 py-4 font-semibold hover:bg-lacoste-cream transition-colors">Explorer la boutique</a></div></section> <section class="section-padding bg-lacoste-dark"><div class="container-custom"><div class="max-w-2xl mx-auto text-center"><h2 class="text-3xl md:text-4xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">Restez informé</h2> <p class="text-white/80 mb-8">Inscrivez-vous à notre newsletter pour recevoir nos dernières actualités, offres exclusives et avant-premières.</p> <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"><input type="email"${attr("value", email)} placeholder="Votre adresse email" class="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/50"/> <button type="submit" class="px-6 py-3 bg-lacoste-gold text-white font-medium hover:bg-lacoste-gold/90 transition-colors rounded-lg">S'inscrire</button></form> <p class="text-white/50 text-sm mt-4">En vous inscrivant, vous acceptez notre politique de confidentialité.</p></div></div></section>`);
  });
}
export {
  _page as default
};
