<script lang="ts">
  import { page } from '$app/stores';
  import ProductCard from '$lib/components/ProductCard.svelte';
  import { getProductById, products } from '$lib/data/products';
  
  let product = $derived(getProductById(Number($page.params.id)));
  let selectedSize = $state('');
  let selectedColor = $state('');
  let quantity = $state(1);
  let activeImageIndex = $state(0);
  
  const relatedProducts = $derived(
    products
      .filter(p => p.category === product?.category && p.id !== product?.id)
      .slice(0, 4)
  );
  
  const reviews = [
    { name: 'Jean P.', rating: 5, text: 'Excellent produit, la qualité est au rendez-vous. Taille parfaitement.', date: '12 janvier 2026' },
    { name: 'Marie L.', rating: 5, text: 'Très satisfaite de mon achat. Le tissu est agréable et la coupe impeccable.', date: '8 janvier 2026' },
    { name: 'Pierre D.', rating: 4, text: 'Bon produit, livraison rapide. Je recommande.', date: '3 janvier 2026' }
  ];
  
  const benefits = [
    { icon: '✓', title: 'Style Iconique', description: 'Design intemporel et élégant' },
    { icon: '♦', title: 'Confort Optimal', description: 'Matières douces et respirantes' },
    { icon: '★', title: 'Qualité Premium', description: 'Finitions soignées et durables' },
    { icon: '↩', title: 'Retours Gratuits', description: '30 jours pour changer d\'avis' }
  ];
</script>

<svelte:head>
  {#if product}
    <title>{product.name} | CROCO+</title>
    <meta name="description" content={product.description}>
  {:else}
    <title>Produit non trouvé | CROCO+</title>
  {/if}
</svelte:head>

{#if product}
  <!-- Product Header Section -->
  <section class="pt-28 pb-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Product Images -->
        <div class="space-y-4">
          <div class="aspect-[3/4] bg-lacoste-cream rounded-xl overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              class="w-full h-full object-cover"
            />
          </div>
          <div class="grid grid-cols-4 gap-4">
            {#each [0, 1, 2, 3] as index}
              <button 
                class="aspect-square bg-lacoste-cream rounded-lg overflow-hidden border-2 transition-colors {activeImageIndex === index ? 'border-lacoste-green' : 'border-transparent'}"
                onclick={() => activeImageIndex = index}
              >
                <img 
                  src={product.image} 
                  alt="{product.name} - vue {index + 1}"
                  class="w-full h-full object-cover"
                />
              </button>
            {/each}
          </div>
        </div>
        
        <!-- Product Info -->
        <div class="lg:pl-8">
          <div class="mb-4">
            <span class="text-sm text-gray-500 uppercase tracking-wider">{product.category}</span>
            {#if product.isNew}
              <span class="ml-2 inline-block bg-lacoste-green text-white text-xs font-medium px-2 py-1 rounded-full">Nouveau</span>
            {/if}
            {#if product.isBestSeller}
              <span class="ml-2 inline-block bg-lacoste-gold text-white text-xs font-medium px-2 py-1 rounded-full">Best-seller</span>
            {/if}
          </div>
          
          <h1 class="text-3xl md:text-4xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">
            {product.name}
          </h1>
          
          <div class="flex items-center gap-4 mb-6">
            <span class="text-2xl font-bold text-lacoste-dark">{product.price} €</span>
            {#if product.originalPrice}
              <span class="text-lg text-gray-400 line-through">{product.originalPrice} €</span>
              <span class="text-sm text-red-500 font-medium">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>
            {/if}
          </div>
          
          <p class="text-gray-600 mb-8">{product.description}</p>
          
          <!-- Color Selection -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-lacoste-dark mb-3">
              Couleur : <span class="font-normal text-gray-600">{selectedColor || 'Sélectionnez'}</span>
            </label>
            <div class="flex flex-wrap gap-2">
              {#each product.colors as color}
                <button 
                  class="px-4 py-2 border rounded-lg text-sm transition-colors {selectedColor === color ? 'border-lacoste-green bg-lacoste-green text-white' : 'border-gray-200 hover:border-lacoste-green'}"
                  onclick={() => selectedColor = color}
                >
                  {color}
                </button>
              {/each}
            </div>
          </div>
          
          <!-- Size Selection -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-3">
              <label class="text-sm font-medium text-lacoste-dark">
                Taille : <span class="font-normal text-gray-600">{selectedSize || 'Sélectionnez'}</span>
              </label>
              <button class="text-sm text-lacoste-green hover:underline">Guide des tailles</button>
            </div>
            <div class="flex flex-wrap gap-2">
              {#each product.sizes as size}
                <button 
                  class="w-12 h-12 border rounded-lg text-sm font-medium transition-colors {selectedSize === size ? 'border-lacoste-green bg-lacoste-green text-white' : 'border-gray-200 hover:border-lacoste-green'}"
                  onclick={() => selectedSize = size}
                >
                  {size}
                </button>
              {/each}
            </div>
          </div>
          
          <!-- Quantity -->
          <div class="mb-8">
            <label class="block text-sm font-medium text-lacoste-dark mb-3">Quantité</label>
            <div class="flex items-center gap-4">
              <div class="flex items-center border border-gray-200 rounded-lg">
                <button 
                  class="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  onclick={() => quantity = Math.max(1, quantity - 1)}
                >
                  -
                </button>
                <span class="w-12 text-center font-medium">{quantity}</span>
                <button 
                  class="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  onclick={() => quantity++}
                >
                  +
                </button>
              </div>
            </div>
          </div>
          
          <!-- Add to Cart -->
          <div class="flex flex-col sm:flex-row gap-4 mb-8">
            <button class="flex-1 btn-primary flex items-center justify-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
              Ajouter au panier
            </button>
            <button class="w-12 h-12 border border-gray-200 rounded-lg flex items-center justify-center hover:border-lacoste-green transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>
          
          <!-- Product Details -->
          <div class="border-t border-gray-200 pt-6">
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-gray-500">Référence</span>
                <p class="font-medium">CRC-{product.id.toString().padStart(4, '0')}</p>
              </div>
              <div>
                <span class="text-gray-500">Disponibilité</span>
                <p class="font-medium text-green-600">En stock</p>
              </div>
              <div>
                <span class="text-gray-500">Livraison</span>
                <p class="font-medium">2-4 jours ouvrés</p>
              </div>
              <div>
                <span class="text-gray-500">Retours</span>
                <p class="font-medium">30 jours gratuits</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Product Details Section -->
  <section class="py-16 bg-lacoste-cream">
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-xl">
          <h3 class="font-semibold text-lacoste-dark mb-4">Description</h3>
          <p class="text-gray-600 text-sm leading-relaxed">
            {product.description} Ce produit incarne l'élégance et le savoir-faire qui font la réputation de notre maison depuis des décennies.
          </p>
        </div>
        <div class="bg-white p-6 rounded-xl">
          <h3 class="font-semibold text-lacoste-dark mb-4">Composition</h3>
          <ul class="text-gray-600 text-sm space-y-2">
            <li>• 100% Coton piqué premium</li>
            <li>• Grammage : 200g/m²</li>
            <li>• Col côtelé renforcé</li>
            <li>• Boutons en nacre véritable</li>
          </ul>
        </div>
        <div class="bg-white p-6 rounded-xl">
          <h3 class="font-semibold text-lacoste-dark mb-4">Entretien</h3>
          <ul class="text-gray-600 text-sm space-y-2">
            <li>• Lavage machine 30°C</li>
            <li>• Ne pas utiliser de sèche-linge</li>
            <li>• Repassage température moyenne</li>
            <li>• Ne pas nettoyer à sec</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Benefits Section -->
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <h2 class="text-2xl font-bold text-lacoste-dark mb-8 text-center" style="font-family: 'Playfair Display', serif;">
        Pourquoi choisir ce produit
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        {#each benefits as benefit}
          <div class="text-center p-4">
            <div class="w-12 h-12 bg-lacoste-cream rounded-full flex items-center justify-center mx-auto mb-3 text-xl text-lacoste-green">
              {benefit.icon}
            </div>
            <h3 class="font-semibold text-lacoste-dark mb-1">{benefit.title}</h3>
            <p class="text-gray-600 text-sm">{benefit.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- Reviews Section -->
  <section class="py-16 bg-lacoste-cream">
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-bold text-lacoste-dark" style="font-family: 'Playfair Display', serif;">
          Avis clients
        </h2>
        <div class="flex items-center gap-2">
          <div class="flex gap-1">
            {#each Array(5) as _}
              <svg class="w-5 h-5 text-lacoste-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            {/each}
          </div>
          <span class="text-gray-600">4.8/5 ({reviews.length} avis)</span>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {#each reviews as review}
          <div class="bg-white p-6 rounded-xl">
            <div class="flex gap-1 mb-3">
              {#each Array(review.rating) as _}
                <svg class="w-4 h-4 text-lacoste-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              {/each}
            </div>
            <p class="text-gray-700 mb-4">"{review.text}"</p>
            <div class="flex items-center justify-between text-sm">
              <span class="font-medium text-lacoste-dark">{review.name}</span>
              <span class="text-gray-500">{review.date}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- Related Products Section -->
  {#if relatedProducts.length > 0}
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 md:px-8">
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-2xl font-bold text-lacoste-dark" style="font-family: 'Playfair Display', serif;">
            Vous aimerez aussi
          </h2>
          <a href="/boutique?category={product.category}" class="text-lacoste-green font-medium hover:underline">
            Voir tout
          </a>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {#each relatedProducts as relatedProduct}
            <ProductCard product={relatedProduct} />
          {/each}
        </div>
      </div>
    </section>
  {/if}
  
  <!-- CTA Section -->
  <section class="py-16 bg-lacoste-green">
    <div class="max-w-7xl mx-auto px-4 md:px-8 text-center">
      <h2 class="text-2xl md:text-3xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
        Besoin d'aide pour choisir ?
      </h2>
      <p class="text-white/90 mb-6">
        Notre équipe est disponible pour vous conseiller et répondre à toutes vos questions.
      </p>
      <a href="/contact" class="inline-block bg-white text-lacoste-green px-8 py-3 font-semibold hover:bg-lacoste-cream transition-colors">
        Nous contacter
      </a>
    </div>
  </section>

{:else}
  <section class="pt-32 pb-16 min-h-screen flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-lacoste-dark mb-4">Produit non trouvé</h1>
      <p class="text-gray-600 mb-8">Le produit que vous recherchez n'existe pas ou a été supprimé.</p>
      <a href="/boutique" class="btn-primary">Retour à la boutique</a>
    </div>
  </section>
{/if}
