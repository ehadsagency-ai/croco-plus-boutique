<script lang="ts">
  import { page } from '$app/stores';
  import BlogCard from '$lib/components/BlogCard.svelte';
  import { getBlogPostBySlug, getRecentPosts, blogPosts } from '$lib/data/blog';
  
  let post = $derived(getBlogPostBySlug($page.params.slug));
  let relatedPosts = $derived(
    blogPosts
      .filter(p => p.slug !== post?.slug && p.category === post?.category)
      .slice(0, 3)
  );
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  
  const testimonial = {
    text: "CROCO+ représente pour moi l'alliance parfaite entre tradition et modernité. Leurs pièces sont devenues des incontournables de ma garde-robe.",
    author: "Élodie Martin",
    role: "Styliste mode"
  };
</script>

<svelte:head>
  {#if post}
    <title>{post.title} | Blog CROCO+</title>
    <meta name="description" content={post.excerpt}>
  {:else}
    <title>Article non trouvé | CROCO+</title>
  {/if}
</svelte:head>

{#if post}
  <!-- Blog Post Header -->
  <section class="pt-28 pb-8 bg-white">
    <div class="max-w-4xl mx-auto px-4 md:px-8">
      <div class="text-center mb-8">
        <a href="/blog" class="inline-flex items-center text-lacoste-green hover:underline mb-6">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Retour au blog
        </a>
        
        <span class="block text-sm text-lacoste-green font-medium uppercase tracking-wider mb-4">
          {post.category}
        </span>
        
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-lacoste-dark mb-6" style="font-family: 'Playfair Display', serif;">
          {post.title}
        </h1>
        
        <div class="flex flex-wrap items-center justify-center gap-4 text-gray-500">
          <span>Par <strong class="text-lacoste-dark">{post.author}</strong></span>
          <span>•</span>
          <span>{formatDate(post.date)}</span>
          <span>•</span>
          <span>{post.readTime} min de lecture</span>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Featured Image -->
  <section class="pb-12">
    <div class="max-w-5xl mx-auto px-4 md:px-8">
      <div class="aspect-[21/9] overflow-hidden rounded-xl">
        <img 
          src={post.image} 
          alt={post.title}
          class="w-full h-full object-cover"
        />
      </div>
    </div>
  </section>
  
  <!-- Blog Post Body -->
  <section class="pb-16">
    <div class="max-w-3xl mx-auto px-4 md:px-8">
      <article class="prose prose-lg max-w-none">
        <div class="text-gray-700 leading-relaxed space-y-6">
          {@html post.content}
        </div>
      </article>
      
      <!-- Share Buttons -->
      <div class="mt-12 pt-8 border-t border-gray-200">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <span class="text-gray-600 font-medium">Partager cet article</span>
          <div class="flex gap-3">
            <button class="w-10 h-10 bg-lacoste-cream rounded-full flex items-center justify-center hover:bg-lacoste-green hover:text-white transition-colors" aria-label="Partager sur Facebook">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
              </svg>
            </button>
            <button class="w-10 h-10 bg-lacoste-cream rounded-full flex items-center justify-center hover:bg-lacoste-green hover:text-white transition-colors" aria-label="Partager sur Twitter">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </button>
            <button class="w-10 h-10 bg-lacoste-cream rounded-full flex items-center justify-center hover:bg-lacoste-green hover:text-white transition-colors" aria-label="Partager par email">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </button>
            <button class="w-10 h-10 bg-lacoste-cream rounded-full flex items-center justify-center hover:bg-lacoste-green hover:text-white transition-colors" aria-label="Copier le lien">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <!-- Author Bio -->
      <div class="mt-8 p-6 bg-lacoste-cream rounded-xl">
        <div class="flex items-start gap-4">
          <div class="w-16 h-16 bg-lacoste-green rounded-full flex items-center justify-center text-white text-xl font-bold">
            {post.author.charAt(0)}
          </div>
          <div>
            <h3 class="font-semibold text-lacoste-dark">{post.author}</h3>
            <p class="text-gray-600 text-sm mt-1">
              Passionné(e) de mode et de style, {post.author} partage ses conseils et inspirations pour vous aider à affirmer votre élégance au quotidien.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Testimonial Section -->
  <section class="py-16 bg-lacoste-cream">
    <div class="max-w-3xl mx-auto px-4 md:px-8 text-center">
      <svg class="w-12 h-12 text-lacoste-green/30 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
      </svg>
      <blockquote class="text-xl md:text-2xl text-lacoste-dark italic mb-6" style="font-family: 'Playfair Display', serif;">
        "{testimonial.text}"
      </blockquote>
      <div>
        <p class="font-semibold text-lacoste-dark">{testimonial.author}</p>
        <p class="text-gray-600 text-sm">{testimonial.role}</p>
      </div>
    </div>
  </section>
  
  <!-- CTA Section -->
  <section class="py-16 bg-lacoste-green">
    <div class="max-w-7xl mx-auto px-4 md:px-8 text-center">
      <h2 class="text-2xl md:text-3xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
        Découvrez notre collection
      </h2>
      <p class="text-white/90 mb-6 max-w-xl mx-auto">
        Inspiré par cet article ? Explorez notre boutique et trouvez les pièces qui sublimeront votre style.
      </p>
      <div class="flex flex-wrap justify-center gap-4">
        <a href="/boutique" class="inline-block bg-white text-lacoste-green px-8 py-3 font-semibold hover:bg-lacoste-cream transition-colors">
          Voir la boutique
        </a>
        <a href="/blog" class="inline-block border-2 border-white text-white px-8 py-3 font-semibold hover:bg-white hover:text-lacoste-green transition-colors">
          Plus d'articles
        </a>
      </div>
    </div>
  </section>
  
  <!-- Related Posts -->
  {#if relatedPosts.length > 0}
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 md:px-8">
        <h2 class="text-2xl font-bold text-lacoste-dark mb-8 text-center" style="font-family: 'Playfair Display', serif;">
          Articles similaires
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          {#each relatedPosts as relatedPost}
            <BlogCard post={relatedPost} />
          {/each}
        </div>
      </div>
    </section>
  {/if}

{:else}
  <section class="pt-32 pb-16 min-h-screen flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-lacoste-dark mb-4">Article non trouvé</h1>
      <p class="text-gray-600 mb-8">L'article que vous recherchez n'existe pas ou a été supprimé.</p>
      <a href="/blog" class="btn-primary">Retour au blog</a>
    </div>
  </section>
{/if}
