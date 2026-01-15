<script lang="ts">
  import type { BlogPost } from '$lib/data/blog';
  
  let { post }: { post: BlogPost } = $props();
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };
</script>

<a href="/article/{post.slug}" class="group block">
  <div class="relative overflow-hidden rounded-lg aspect-[16/10]">
    <img 
      src={post.image} 
      alt={post.title}
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <span class="absolute top-3 left-3 bg-white/90 text-lacoste-dark text-xs font-medium px-3 py-1 rounded-full capitalize">
      {post.category}
    </span>
  </div>
  <div class="mt-4">
    <div class="flex items-center gap-3 text-sm text-gray-500 mb-2">
      <span>{formatDate(post.date)}</span>
      <span>•</span>
      <span>{post.readTime} min de lecture</span>
    </div>
    <h3 class="text-lg font-semibold text-lacoste-dark group-hover:text-lacoste-green transition-colors line-clamp-2">
      {post.title}
    </h3>
    <p class="mt-2 text-gray-600 line-clamp-2">{post.excerpt}</p>
    <div class="mt-4 flex items-center text-lacoste-green font-medium">
      <span>Lire l'article</span>
      <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </div>
  </div>
</a>
