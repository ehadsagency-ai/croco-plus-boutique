<script lang="ts">
  import { page } from '$app/stores';
  import ProductCard from '$lib/components/ProductCard.svelte';
  import { products, getProductsByCategory } from '$lib/data/products';
  
  let selectedCategory = $state('all');
  let sortBy = $state('default');
  
  $effect(() => {
    const urlCategory = $page.url.searchParams.get('category');
    if (urlCategory) {
      selectedCategory = urlCategory;
    }
  });
  
  const categories = [
    { value: 'all', label: 'Tous' },
    { value: 'homme', label: 'Homme' },
    { value: 'femme', label: 'Femme' },
    { value: 'enfant', label: 'Enfant' }
  ];
  
  const sortOptions = [
    { value: 'default', label: 'Par défaut' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'new', label: 'Nouveautés' }
  ];
  
  let filteredProducts = $derived.by(() => {
    let result = getProductsByCategory(selectedCategory);
    
    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'new':
        result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }
    
    return result;
  });
  
  const faqs = [
    { 
      question: 'Comment passer une commande ?', 
      answer: 'Ajoutez les articles souhaités à votre panier, puis procédez au paiement en suivant les étapes indiquées.',
    },
    { 
      question: 'Quels moyens de paiement acceptez-vous ?', 
      answer: 'Nous acceptons les cartes bancaires (Visa, Mastercard, American Express), PayPal et le paiement en 3 fois sans frais.',
    },
    { 
      question: 'Puis-je modifier ma commande ?', 
      answer: 'Vous pouvez modifier votre commande dans l\'heure suivant sa validation en nous contactant par email.',
    }
  ];
  
  let faqStates = $state(faqs.map(() => false));
</script>

<svelte:head>
  <title>Boutique | CROCO+</title>
  <meta name="description" content="Découvrez notre collection complète de vêtements pour homme, femme et enfant.">
</svelte:head>

<!-- Header Section -->
<section class="pt-32 pb-16 bg-lacoste-green">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="text-center">
      <h1 class="text-4xl md:text-5xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
        Boutique
      </h1>
      <p class="text-white/90 max-w-2xl mx-auto">
        Explorez notre collection complète de vêtements pour homme, femme et enfant. 
        Des pièces élégantes et intemporelles pour toute la famille.
      </p>
    </div>
  </div>
</section>

<!-- Products Section -->
<section class="section-padding bg-white">
  <div class="container-custom">
    <!-- Filters -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-8 border-b border-gray-200">
      <div class="flex flex-wrap gap-2">
        {#each categories as category}
          <button 
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors {selectedCategory === category.value ? 'bg-lacoste-green text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
            onclick={() => selectedCategory = category.value}
          >
            {category.label}
          </button>
        {/each}
      </div>
      
      <div class="flex items-center gap-4">
        <span class="text-gray-500 text-sm">{filteredProducts.length} produits</span>
        <select 
          bind:value={sortBy}
          class="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-lacoste-green"
        >
          {#each sortOptions as option}
            <option value={option.value}>{option.label}</option>
          {/each}
        </select>
      </div>
    </div>
    
    <!-- Products Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {#each filteredProducts as product}
        <ProductCard {product} />
      {/each}
    </div>
    
    {#if filteredProducts.length === 0}
      <div class="text-center py-16">
        <p class="text-gray-500">Aucun produit trouvé dans cette catégorie.</p>
      </div>
    {/if}
  </div>
</section>

<!-- Customer Logos / Trust Section -->
<section class="py-12 bg-lacoste-cream">
  <div class="container-custom">
    <div class="text-center">
      <p class="text-gray-600 mb-6">Ils nous font confiance</p>
      <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16">
        <span class="text-2xl font-bold text-gray-300">VOGUE</span>
        <span class="text-2xl font-bold text-gray-300">ELLE</span>
        <span class="text-2xl font-bold text-gray-300">GQ</span>
        <span class="text-2xl font-bold text-gray-300">MARIE CLAIRE</span>
        <span class="text-2xl font-bold text-gray-300">L'OFFICIEL</span>
      </div>
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="section-padding bg-lacoste-green">
  <div class="container-custom text-center">
    <h2 class="text-3xl md:text-4xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
      Restez informé des nouveautés
    </h2>
    <p class="text-white/90 max-w-2xl mx-auto mb-8">
      Inscrivez-vous à notre newsletter pour être le premier à découvrir nos nouvelles collections et offres exclusives.
    </p>
    <a href="/contact" class="inline-block bg-white text-lacoste-green px-8 py-4 font-semibold hover:bg-lacoste-cream transition-colors">
      Nous contacter
    </a>
  </div>
</section>

<!-- FAQ Section -->
<section class="section-padding bg-white">
  <div class="container-custom">
    <div class="max-w-3xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">
          Questions sur vos achats
        </h2>
        <p class="text-gray-600">
          Retrouvez les réponses aux questions les plus fréquentes.
        </p>
      </div>
      
      <div class="space-y-4">
        {#each faqs as faq, i}
          <div class="bg-lacoste-cream rounded-lg overflow-hidden">
            <button 
              class="w-full px-6 py-4 text-left flex items-center justify-between font-medium text-lacoste-dark hover:bg-lacoste-cream/80 transition-colors"
              onclick={() => faqStates[i] = !faqStates[i]}
            >
              <span>{faq.question}</span>
              <svg class="w-5 h-5 transition-transform {faqStates[i] ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            {#if faqStates[i]}
              <div class="px-6 pb-4 text-gray-600">
                {faq.answer}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
