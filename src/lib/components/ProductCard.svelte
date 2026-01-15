<script lang="ts">
  import type { Product } from '$lib/data/products';
  
  let { product }: { product: Product } = $props();
</script>

<a href="/produit/{product.id}" class="group block">
  <div class="relative overflow-hidden bg-lacoste-cream rounded-lg aspect-[3/4]">
    <img 
      src={product.image} 
      alt={product.name}
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    {#if product.isNew}
      <span class="absolute top-3 left-3 bg-lacoste-green text-white text-xs font-medium px-3 py-1 rounded-full">
        Nouveau
      </span>
    {/if}
    {#if product.isBestSeller}
      <span class="absolute top-3 left-3 bg-lacoste-gold text-white text-xs font-medium px-3 py-1 rounded-full">
        Best-seller
      </span>
    {/if}
    {#if product.originalPrice}
      <span class="absolute top-3 right-3 bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-full">
        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
      </span>
    {/if}
    <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <button class="w-full bg-white text-lacoste-dark py-2 font-medium hover:bg-lacoste-green hover:text-white transition-colors">
        Voir le produit
      </button>
    </div>
  </div>
  <div class="mt-4">
    <p class="text-xs text-gray-500 uppercase tracking-wider mb-1">{product.category}</p>
    <h3 class="font-medium text-lacoste-dark group-hover:text-lacoste-green transition-colors">{product.name}</h3>
    <div class="flex items-center gap-2 mt-2">
      <span class="font-semibold text-lacoste-dark">{product.price} €</span>
      {#if product.originalPrice}
        <span class="text-sm text-gray-400 line-through">{product.originalPrice} €</span>
      {/if}
    </div>
    <div class="flex gap-1 mt-2">
      {#each product.colors.slice(0, 3) as color}
        <span class="text-xs text-gray-500">{color}</span>
        {#if product.colors.indexOf(color) < Math.min(product.colors.length, 3) - 1}
          <span class="text-xs text-gray-300">•</span>
        {/if}
      {/each}
      {#if product.colors.length > 3}
        <span class="text-xs text-gray-500">+{product.colors.length - 3}</span>
      {/if}
    </div>
  </div>
</a>
