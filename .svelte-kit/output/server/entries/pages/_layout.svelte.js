import { _ as attr_class, $ as ensure_array_like, a0 as attr, a1 as stringify, a2 as store_get, a3 as unsubscribe_stores, a4 as head } from "../../chunks/index.js";
import { p as page } from "../../chunks/stores.js";
import { e as escape_html } from "../../chunks/context.js";
function Navbar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const navLinks = [
      { href: "/", label: "Accueil" },
      { href: "/boutique", label: "Boutique" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" }
    ];
    $$renderer2.push(`<nav${attr_class(`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${stringify("bg-white/95")}`)}><div class="max-w-7xl mx-auto px-4 md:px-8"><div class="flex items-center justify-between h-20"><a href="/" class="flex items-center gap-2"><div class="w-10 h-10 bg-lacoste-green rounded-full flex items-center justify-center"><svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path></svg></div> <span class="text-2xl font-bold text-lacoste-green" style="font-family: 'Playfair Display', serif;">CROCO+</span></a> <div class="hidden md:flex items-center gap-8"><!--[-->`);
    const each_array = ensure_array_like(navLinks);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      $$renderer2.push(`<a${attr("href", link.href)}${attr_class(`text-lacoste-dark hover:text-lacoste-green transition-colors font-medium ${stringify(store_get($$store_subs ??= {}, "$page", page).url.pathname === link.href ? "text-lacoste-green" : "")}`)}>${escape_html(link.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="hidden md:flex items-center gap-4"><button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Rechercher"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button> <button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Compte"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></button> <button class="p-2 hover:bg-gray-100 rounded-full transition-colors relative" aria-label="Panier"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg> <span class="absolute -top-1 -right-1 w-5 h-5 bg-lacoste-green text-white text-xs rounded-full flex items-center justify-center">0</span></button></div> <button class="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Menu"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">`);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>`);
    }
    $$renderer2.push(`<!--]--></svg></button></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div></nav>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    const footerLinks = {
      boutique: [
        { href: "/boutique?category=homme", label: "Homme" },
        { href: "/boutique?category=femme", label: "Femme" },
        { href: "/boutique?category=enfant", label: "Enfant" },
        { href: "/boutique", label: "Nouveautés" }
      ],
      aide: [
        { href: "/contact", label: "Contact" },
        { href: "/contact#faq", label: "FAQ" },
        { href: "#", label: "Livraison" },
        { href: "#", label: "Retours" }
      ],
      entreprise: [
        { href: "#", label: "À propos" },
        { href: "/blog", label: "Blog" },
        { href: "#", label: "Carrières" },
        { href: "#", label: "Presse" }
      ]
    };
    $$renderer2.push(`<footer class="bg-lacoste-dark text-white"><div class="max-w-7xl mx-auto px-4 md:px-8 py-16"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"><div class="lg:col-span-1"><a href="/" class="flex items-center gap-2 mb-6"><div class="w-10 h-10 bg-white rounded-full flex items-center justify-center"><svg class="w-6 h-6 text-lacoste-green" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path></svg></div> <span class="text-2xl font-bold" style="font-family: 'Playfair Display', serif;">CROCO+</span></a> <p class="text-gray-400 mb-6">L'élégance intemporelle depuis 1933. Découvrez nos collections homme, femme et enfant.</p> <div class="flex gap-4"><a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"></path></svg></a> <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg></a> <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Twitter"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg></a></div></div> <div><h3 class="text-lg font-semibold mb-6">Boutique</h3> <ul class="space-y-3"><!--[-->`);
    const each_array = ensure_array_like(footerLinks.boutique);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      $$renderer2.push(`<li><a${attr("href", link.href)} class="text-gray-400 hover:text-white transition-colors">${escape_html(link.label)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div> <div><h3 class="text-lg font-semibold mb-6">Aide</h3> <ul class="space-y-3"><!--[-->`);
    const each_array_1 = ensure_array_like(footerLinks.aide);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let link = each_array_1[$$index_1];
      $$renderer2.push(`<li><a${attr("href", link.href)} class="text-gray-400 hover:text-white transition-colors">${escape_html(link.label)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div> <div><h3 class="text-lg font-semibold mb-6">Entreprise</h3> <ul class="space-y-3"><!--[-->`);
    const each_array_2 = ensure_array_like(footerLinks.entreprise);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let link = each_array_2[$$index_2];
      $$renderer2.push(`<li><a${attr("href", link.href)} class="text-gray-400 hover:text-white transition-colors">${escape_html(link.label)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div></div> <div class="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"><p class="text-gray-400 text-sm">© ${escape_html(currentYear)} CROCO+. Tous droits réservés.</p> <div class="flex gap-6 text-sm"><a href="#" class="text-gray-400 hover:text-white transition-colors">Mentions légales</a> <a href="#" class="text-gray-400 hover:text-white transition-colors">Confidentialité</a> <a href="#" class="text-gray-400 hover:text-white transition-colors">CGV</a></div></div></div></footer>`);
  });
}
function _layout($$renderer, $$props) {
  let { children } = $$props;
  head("12qhfyh", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>CROCO+ | Boutique en ligne</title>`);
    });
    $$renderer2.push(`<link rel="preconnect" href="https://fonts.googleapis.com"/> <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/> <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;family=Playfair+Display:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>`);
  });
  $$renderer.push(`<div class="min-h-screen flex flex-col">`);
  Navbar($$renderer);
  $$renderer.push(`<!----> <main class="flex-grow">`);
  children($$renderer);
  $$renderer.push(`<!----></main> `);
  Footer($$renderer);
  $$renderer.push(`<!----></div>`);
}
export {
  _layout as default
};
