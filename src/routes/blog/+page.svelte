<script lang="ts">
  import BlogCard from '$lib/components/BlogCard.svelte';
  import { blogPosts, getBlogPostsByCategory } from '$lib/data/blog';
  
  let selectedCategory = $state('all');
  let email = $state('');
  
  const categories = [
    { value: 'all', label: 'Tous' },
    { value: 'homme', label: 'Homme' },
    { value: 'femme', label: 'Femme' },
    { value: 'enfant', label: 'Enfant' },
    { value: 'lifestyle', label: 'Lifestyle' }
  ];
  
  let filteredPosts = $derived(getBlogPostsByCategory(selectedCategory));
  let featuredPost = $derived(filteredPosts[0]);
  let otherPosts = $derived(filteredPosts.slice(1));
</script>

<svelte:head>
  <title>Blog | CROCO+</title>
  <meta name="description" content="Découvrez nos articles sur la mode, les tendances et le lifestyle. Conseils style et actualités de la maison CROCO+.">
</svelte:head>

<!-- Header Section -->
<section class="pt-32 pb-16 bg-lacoste-green">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="text-center">
      <h1 class="text-4xl md:text-5xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
        Le Blog CROCO+
      </h1>
      <p class="text-white/90 max-w-2xl mx-auto">
        Découvrez nos articles sur les dernières tendances, conseils de style et actualités de la maison.
        Inspirez-vous et restez à la pointe de l'élégance.
      </p>
    </div>
  </div>
</section>

<!-- Featured Post -->
{#if featuredPost}
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <a href="/article/{featuredPost.slug}" class="group block">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div class="aspect-[16/10] overflow-hidden rounded-xl">
            <img 
              src={featuredPost.image} 
              alt={featuredPost.title}
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div class="lg:pl-8">
            <span class="inline-block bg-lacoste-green text-white text-xs font-medium px-3 py-1 rounded-full mb-4 capitalize">
              {featuredPost.category}
            </span>
            <h2 class="text-2xl md:text-3xl font-bold text-lacoste-dark mb-4 group-hover:text-lacoste-green transition-colors" style="font-family: 'Playfair Display', serif;">
              {featuredPost.title}
            </h2>
            <p class="text-gray-600 mb-6">{featuredPost.excerpt}</p>
            <div class="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <span>Par {featuredPost.author}</span>
              <span>•</span>
              <span>{featuredPost.readTime} min de lecture</span>
            </div>
            <span class="inline-flex items-center text-lacoste-green font-medium group-hover:gap-3 gap-2 transition-all">
              Lire l'article
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </span>
          </div>
        </div>
      </a>
    </div>
  </section>
{/if}

<!-- Blog List Section -->
<section class="py-16 bg-lacoste-cream">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <!-- Category Filter -->
    <div class="flex flex-wrap justify-center gap-2 mb-12">
      {#each categories as category}
        <button 
          class="px-4 py-2 rounded-full text-sm font-medium transition-colors {selectedCategory === category.value ? 'bg-lacoste-green text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}"
          onclick={() => selectedCategory = category.value}
        >
          {category.label}
        </button>
      {/each}
    </div>
    
    <!-- Articles Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each otherPosts as post}
        <BlogCard {post} />
      {/each}
    </div>
    
    {#if filteredPosts.length === 0}
      <div class="text-center py-16">
        <p class="text-gray-500">Aucun article trouvé dans cette catégorie.</p>
      </div>
    {/if}
    
    {#if filteredPosts.length <= 1 && selectedCategory !== 'all'}
      <div class="text-center mt-8">
        <button 
          class="text-lacoste-green font-medium hover:underline"
          onclick={() => selectedCategory = 'all'}
        >
          Voir tous les articles
        </button>
      </div>
    {/if}
  </div>
</section>

<!-- Newsletter Section -->
<section class="py-16 bg-lacoste-dark">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="max-w-2xl mx-auto text-center">
      <h2 class="text-3xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
        Ne manquez aucun article
      </h2>
      <p class="text-white/80 mb-8">
        Inscrivez-vous à notre newsletter pour recevoir nos derniers articles, conseils de style et actualités exclusives.
      </p>
      <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onsubmit={(e) => e.preventDefault()}>
        <input 
          type="email" 
          bind:value={email}
          placeholder="Votre adresse email"
          class="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/50"
        />
        <button type="submit" class="px-6 py-3 bg-lacoste-gold text-white font-medium hover:bg-lacoste-gold/90 transition-colors rounded-lg">
          S'abonner
        </button>
      </form>
    </div>
  </div>
</section>
