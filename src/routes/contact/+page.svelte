<script lang="ts">
  let formData = $state({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  let formSubmitted = $state(false);
  
  const handleSubmit = (e: Event) => {
    e.preventDefault();
    formSubmitted = true;
    // Reset form
    formData = { name: '', email: '', subject: '', message: '' };
  };
  
  const contactInfo = [
    { icon: '📍', title: 'Adresse', content: '123 Avenue des Champs-Élysées\n75008 Paris, France' },
    { icon: '📞', title: 'Téléphone', content: '+33 1 23 45 67 89' },
    { icon: '✉️', title: 'Email', content: 'contact@crocoplus.fr' },
    { icon: '🕐', title: 'Horaires', content: 'Lun - Sam : 10h - 19h\nDimanche : Fermé' }
  ];
  
  const locations = [
    { name: 'Paris - Champs-Élysées', address: '123 Avenue des Champs-Élysées, 75008 Paris', phone: '+33 1 23 45 67 89' },
    { name: 'Lyon - Part-Dieu', address: '45 Rue de la République, 69002 Lyon', phone: '+33 4 56 78 90 12' },
    { name: 'Marseille - Vieux Port', address: '78 Quai du Port, 13002 Marseille', phone: '+33 4 91 23 45 67' }
  ];
  
  const faqs = [
    { 
      question: 'Comment suivre ma commande ?', 
      answer: 'Connectez-vous à votre compte et accédez à la section "Mes commandes" pour suivre l\'état de votre livraison en temps réel.',
    },
    { 
      question: 'Quel est le délai de réponse du service client ?', 
      answer: 'Notre équipe répond généralement sous 24 à 48 heures ouvrées. Pour les demandes urgentes, privilégiez le téléphone.',
    },
    { 
      question: 'Comment effectuer un échange ?', 
      answer: 'Vous pouvez effectuer un échange en boutique ou en ligne. Connectez-vous à votre compte et suivez la procédure de retour/échange.',
    },
    { 
      question: 'Proposez-vous des cartes cadeaux ?', 
      answer: 'Oui, nos cartes cadeaux sont disponibles en boutique et en ligne, avec des montants de 50€ à 500€.',
    }
  ];
  
  let faqStates = $state(faqs.map(() => false));
</script>

<svelte:head>
  <title>Contact | CROCO+</title>
  <meta name="description" content="Contactez-nous pour toute question sur vos commandes, nos produits ou nos services. Notre équipe est à votre écoute.">
</svelte:head>

<!-- Header Section -->
<section class="pt-32 pb-16 bg-lacoste-green">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="text-center">
      <h1 class="text-4xl md:text-5xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
        Contactez-nous
      </h1>
      <p class="text-white/90 max-w-2xl mx-auto">
        Notre équipe est à votre disposition pour répondre à toutes vos questions.
        N'hésitez pas à nous contacter par le moyen qui vous convient le mieux.
      </p>
    </div>
  </div>
</section>

<!-- Contact Info Section -->
<section class="py-16 bg-white">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each contactInfo as info}
        <div class="text-center p-6 bg-lacoste-cream rounded-xl">
          <div class="text-3xl mb-4">{info.icon}</div>
          <h3 class="font-semibold text-lacoste-dark mb-2">{info.title}</h3>
          <p class="text-gray-600 whitespace-pre-line">{info.content}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Contact Form Section -->
<section class="py-16 bg-lacoste-cream">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h2 class="text-3xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">
          Envoyez-nous un message
        </h2>
        <p class="text-gray-600 mb-8">
          Remplissez le formulaire ci-dessous et notre équipe vous répondra dans les plus brefs délais.
        </p>
        
        {#if formSubmitted}
          <div class="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl mb-6">
            <h3 class="font-semibold mb-2">Message envoyé !</h3>
            <p>Merci pour votre message. Notre équipe vous répondra sous 24 à 48 heures.</p>
          </div>
        {/if}
        
        <form onsubmit={handleSubmit} class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label for="name" class="block text-sm font-medium text-lacoste-dark mb-2">Nom complet</label>
              <input 
                type="text" 
                id="name"
                bind:value={formData.name}
                required
                class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-lacoste-green"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-lacoste-dark mb-2">Email</label>
              <input 
                type="email" 
                id="email"
                bind:value={formData.email}
                required
                class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-lacoste-green"
                placeholder="jean@exemple.fr"
              />
            </div>
          </div>
          
          <div>
            <label for="subject" class="block text-sm font-medium text-lacoste-dark mb-2">Sujet</label>
            <select 
              id="subject"
              bind:value={formData.subject}
              required
              class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-lacoste-green"
            >
              <option value="">Sélectionnez un sujet</option>
              <option value="commande">Question sur une commande</option>
              <option value="produit">Information produit</option>
              <option value="retour">Retour ou échange</option>
              <option value="autre">Autre demande</option>
            </select>
          </div>
          
          <div>
            <label for="message" class="block text-sm font-medium text-lacoste-dark mb-2">Message</label>
            <textarea 
              id="message"
              bind:value={formData.message}
              required
              rows="5"
              class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-lacoste-green resize-none"
              placeholder="Votre message..."
            ></textarea>
          </div>
          
          <button type="submit" class="btn-primary w-full sm:w-auto">
            Envoyer le message
          </button>
        </form>
      </div>
      
      <div class="lg:pl-8">
        <div class="bg-white p-8 rounded-xl h-full">
          <h3 class="text-xl font-semibold text-lacoste-dark mb-6">Pourquoi nous contacter ?</h3>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-lacoste-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <div>
                <strong class="text-lacoste-dark">Suivi de commande</strong>
                <p class="text-gray-600 text-sm">Obtenez des informations sur l'état de votre livraison</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-lacoste-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <div>
                <strong class="text-lacoste-dark">Conseils personnalisés</strong>
                <p class="text-gray-600 text-sm">Nos experts vous guident dans vos choix</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-lacoste-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <div>
                <strong class="text-lacoste-dark">Service après-vente</strong>
                <p class="text-gray-600 text-sm">Assistance pour retours et échanges</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-lacoste-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <div>
                <strong class="text-lacoste-dark">Partenariats</strong>
                <p class="text-gray-600 text-sm">Opportunités de collaboration</p>
              </div>
            </li>
          </ul>
          
          <div class="mt-8 pt-8 border-t border-gray-100">
            <p class="text-gray-600 text-sm">
              <strong>Réponse garantie</strong> sous 24-48h ouvrées. Pour les demandes urgentes, appelez-nous directement.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Locations Section -->
<section class="py-16 bg-white">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">
        Nos Boutiques
      </h2>
      <p class="text-gray-600 max-w-2xl mx-auto">
        Retrouvez-nous dans nos boutiques pour une expérience shopping personnalisée.
      </p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      {#each locations as location}
        <div class="bg-lacoste-cream p-6 rounded-xl">
          <h3 class="font-semibold text-lacoste-dark mb-3">{location.name}</h3>
          <p class="text-gray-600 text-sm mb-2">{location.address}</p>
          <p class="text-lacoste-green font-medium">{location.phone}</p>
          <button class="mt-4 text-sm text-lacoste-green hover:underline flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            Voir sur la carte
          </button>
        </div>
      {/each}
    </div>
    
    <!-- Map Placeholder -->
    <div class="mt-8 bg-gray-200 rounded-xl h-80 flex items-center justify-center">
      <div class="text-center text-gray-500">
        <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <p>Carte interactive</p>
      </div>
    </div>
  </div>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-16 bg-lacoste-cream">
  <div class="max-w-3xl mx-auto px-4 md:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-lacoste-dark mb-4" style="font-family: 'Playfair Display', serif;">
        Questions Fréquentes
      </h2>
      <p class="text-gray-600">
        Retrouvez les réponses aux questions les plus posées.
      </p>
    </div>
    
    <div class="space-y-4">
      {#each faqs as faq, i}
        <div class="bg-white rounded-lg overflow-hidden">
          <button 
            class="w-full px-6 py-4 text-left flex items-center justify-between font-medium text-lacoste-dark hover:bg-gray-50 transition-colors"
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
</section>

<!-- CTA Section -->
<section class="py-16 bg-lacoste-green">
  <div class="max-w-7xl mx-auto px-4 md:px-8 text-center">
    <h2 class="text-2xl md:text-3xl font-bold text-white mb-4" style="font-family: 'Playfair Display', serif;">
      Suivez-nous sur les réseaux
    </h2>
    <p class="text-white/90 mb-8 max-w-xl mx-auto">
      Restez connecté avec CROCO+ pour découvrir nos dernières actualités, offres exclusives et inspirations mode.
    </p>
    <div class="flex justify-center gap-4">
      <a href="#" class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white" aria-label="Facebook">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
        </svg>
      </a>
      <a href="#" class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white" aria-label="Instagram">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      </a>
      <a href="#" class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white" aria-label="Twitter">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      </a>
      <a href="#" class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white" aria-label="YouTube">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      </a>
    </div>
  </div>
</section>
