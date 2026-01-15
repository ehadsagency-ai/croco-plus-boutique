<script lang="ts">
  import { page } from '$app/stores';
  
  let isMenuOpen = $state(false);
  let isScrolled = $state(false);
  
  $effect(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 20;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });
  
  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/boutique', label: 'Boutique' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' }
  ];
</script>

<nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {isScrolled ? 'bg-white shadow-md' : 'bg-white/95'}">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="flex items-center justify-between h-20">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2">
        <div class="w-10 h-10 bg-lacoste-green rounded-full flex items-center justify-center">
          <svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        </div>
        <span class="text-2xl font-bold text-lacoste-green" style="font-family: 'Playfair Display', serif;">CROCO+</span>
      </a>
      
      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-8">
        {#each navLinks as link}
          <a 
            href={link.href} 
            class="text-lacoste-dark hover:text-lacoste-green transition-colors font-medium {$page.url.pathname === link.href ? 'text-lacoste-green' : ''}"
          >
            {link.label}
          </a>
        {/each}
      </div>
      
      <!-- Desktop Actions -->
      <div class="hidden md:flex items-center gap-4">
        <button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Rechercher">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </button>
        <button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Compte">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </button>
        <button class="p-2 hover:bg-gray-100 rounded-full transition-colors relative" aria-label="Panier">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
          <span class="absolute -top-1 -right-1 w-5 h-5 bg-lacoste-green text-white text-xs rounded-full flex items-center justify-center">0</span>
        </button>
      </div>
      
      <!-- Mobile Menu Button -->
      <button 
        class="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        onclick={() => isMenuOpen = !isMenuOpen}
        aria-label="Menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {#if isMenuOpen}
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          {:else}
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          {/if}
        </svg>
      </button>
    </div>
    
    <!-- Mobile Menu -->
    {#if isMenuOpen}
      <div class="md:hidden py-4 border-t border-gray-100">
        <div class="flex flex-col gap-4">
          {#each navLinks as link}
            <a 
              href={link.href} 
              class="text-lacoste-dark hover:text-lacoste-green transition-colors font-medium py-2 {$page.url.pathname === link.href ? 'text-lacoste-green' : ''}"
              onclick={() => isMenuOpen = false}
            >
              {link.label}
            </a>
          {/each}
          <div class="flex items-center gap-4 pt-4 border-t border-gray-100">
            <button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Rechercher">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
            <button class="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Compte">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </button>
            <button class="p-2 hover:bg-gray-100 rounded-full transition-colors relative" aria-label="Panier">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
              <span class="absolute -top-1 -right-1 w-5 h-5 bg-lacoste-green text-white text-xs rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </div>
      </div>
    {/if}
  </div>
</nav>
