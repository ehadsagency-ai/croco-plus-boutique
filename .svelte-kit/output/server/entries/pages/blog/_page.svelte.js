import { a4 as head, a0 as attr, a1 as stringify, $ as ensure_array_like, _ as attr_class } from "../../../chunks/index.js";
import { B as BlogCard } from "../../../chunks/BlogCard.js";
import { c as getBlogPostsByCategory } from "../../../chunks/blog.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let selectedCategory = "all";
    let email = "";
    const categories = [
      { value: "all", label: "Tous" },
      { value: "homme", label: "Homme" },
      { value: "femme", label: "Femme" },
      { value: "enfant", label: "Enfant" },
      { value: "lifestyle", label: "Lifestyle" }
    ];
    let filteredPosts = getBlogPostsByCategory();
    let featuredPost = filteredPosts[0];
    let otherPosts = filteredPosts.slice(1);
    head("u4k2t", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Blog | CROCO+</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Découvrez nos articles sur la mode, les tendances et le lifestyle. Conseils style et actualités de la maison CROCO+."/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-16 bg-lacoste-green"><div class="max-w-7xl mx-auto px-4 md:px-8"><div class="text-center"><h1 class="text-4xl md:text-5xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">Le Blog CROCO+</h1> <p class="text-white/90 max-w-2xl mx-auto">Découvrez nos articles sur les dernières tendances, conseils de style et actualités de la maison.
        Inspirez-vous et restez à la pointe de l'élégance.</p></div></div></section> `);
    if (featuredPost) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section class="py-16 bg-white"><div class="max-w-7xl mx-auto px-4 md:px-8"><a${attr("href", `/article/${stringify(featuredPost.slug)}`)} class="group block"><div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"><div class="aspect-[16/10] overflow-hidden rounded-xl"><img${attr("src", featuredPost.image)}${attr("alt", featuredPost.title)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/></div> <div class="lg:pl-8"><span class="inline-block bg-lacoste-green text-white text-xs font-medium px-3 py-1 rounded-full mb-4 capitalize">${escape_html(featuredPost.category)}</span> <h2 class="text-2xl md:text-3xl font-bold text-lacoste-dark mb-4 group-hover:text-lacoste-green transition-colors" style="font-family: 'Playfair Display', serif;">${escape_html(featuredPost.title)}</h2> <p class="text-gray-600 mb-6">${escape_html(featuredPost.excerpt)}</p> <div class="flex items-center gap-4 text-sm text-gray-500 mb-6"><span>Par ${escape_html(featuredPost.author)}</span> <span>•</span> <span>${escape_html(featuredPost.readTime)} min de lecture</span></div> <span class="inline-flex items-center text-lacoste-green font-medium group-hover:gap-3 gap-2 transition-all">Lire l'article <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></span></div></div></a></div></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <section class="py-16 bg-lacoste-cream"><div class="max-w-7xl mx-auto px-4 md:px-8"><div class="flex flex-wrap justify-center gap-2 mb-12"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let category = each_array[$$index];
      $$renderer2.push(`<button${attr_class(`px-4 py-2 rounded-full text-sm font-medium transition-colors ${stringify(selectedCategory === category.value ? "bg-lacoste-green text-white" : "bg-white text-gray-700 hover:bg-gray-100")}`)}>${escape_html(category.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
    const each_array_1 = ensure_array_like(otherPosts);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let post = each_array_1[$$index_1];
      BlogCard($$renderer2, { post });
    }
    $$renderer2.push(`<!--]--></div> `);
    if (filteredPosts.length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="text-center py-16"><p class="text-gray-500">Aucun article trouvé dans cette catégorie.</p></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (filteredPosts.length <= 1 && selectedCategory !== "all") ;
    else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div></section> <section class="py-16 bg-lacoste-dark"><div class="max-w-7xl mx-auto px-4 md:px-8"><div class="max-w-2xl mx-auto text-center"><h2 class="text-3xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">Ne manquez aucun article</h2> <p class="text-white/80 mb-8">Inscrivez-vous à notre newsletter pour recevoir nos derniers articles, conseils de style et actualités exclusives.</p> <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"><input type="email"${attr("value", email)} placeholder="Votre adresse email" class="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/50"/> <button type="submit" class="px-6 py-3 bg-lacoste-gold text-white font-medium hover:bg-lacoste-gold/90 transition-colors rounded-lg">S'abonner</button></form></div></div></section>`);
  });
}
export {
  _page as default
};
