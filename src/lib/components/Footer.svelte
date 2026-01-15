<script lang="ts">
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    boutique: [
      { href: '/boutique?category=homme', label: 'Homme' },
      { href: '/boutique?category=femme', label: 'Femme' },
      { href: '/boutique?category=enfant', label: 'Enfant' },
      { href: '/boutique', label: 'Nouveautés' }
    ],
    aide: [
      { href: '/contact', label: 'Contact' },
      { href: '/contact#faq', label: 'FAQ' },
      { href: '#', label: 'Livraison' },
      { href: '#', label: 'Retours' }
    ],
    entreprise: [
      { href: '#', label: 'À propos' },
      { href: '/blog', label: 'Blog' },
      { href: '#', label: 'Carrières' },
      { href: '#', label: 'Presse' }
    ]
  };
</script>

<footer class="bg-lacoste-dark text-white">
  <div class="max-w-7xl mx-auto px-4 md:px-8 py-16">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      <!-- Brand -->
      <div class="lg:col-span-1">
        <a href="/" class="flex items-center gap-2 mb-6">
          <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-lacoste-green" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <span class="text-2xl font-bold" style="font-family: 'Playfair Display', serif;">CROCO+</span>
        </a>
        <p class="text-gray-400 mb-6">
          L'élégance intemporelle depuis 1933. Découvrez nos collections homme, femme et enfant.
        </p>
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
            </svg>
          </a>
          <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Twitter">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        </div>
      </div>
      
      <!-- Boutique Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6">Boutique</h3>
        <ul class="space-y-3">
          {#each footerLinks.boutique as link}
            <li>
              <a href={link.href} class="text-gray-400 hover:text-white transition-colors">{link.label}</a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Aide Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6">Aide</h3>
        <ul class="space-y-3">
          {#each footerLinks.aide as link}
            <li>
              <a href={link.href} class="text-gray-400 hover:text-white transition-colors">{link.label}</a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Entreprise Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6">Entreprise</h3>
        <ul class="space-y-3">
          {#each footerLinks.entreprise as link}
            <li>
              <a href={link.href} class="text-gray-400 hover:text-white transition-colors">{link.label}</a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
    
    <!-- Bottom Bar -->
    <div class="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p class="text-gray-400 text-sm">
        © {currentYear} CROCO+. Tous droits réservés.
      </p>
      <div class="flex gap-6 text-sm">
        <a href="#" class="text-gray-400 hover:text-white transition-colors">Mentions légales</a>
        <a href="#" class="text-gray-400 hover:text-white transition-colors">Confidentialité</a>
        <a href="#" class="text-gray-400 hover:text-white transition-colors">CGV</a>
      </div>
    </div>
  </div>
</footer>
