export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: 'homme' | 'femme' | 'enfant' | 'lifestyle';
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Les tendances polo pour l'été 2026",
    slug: "tendances-polo-ete-2026",
    excerpt: "Découvrez les couleurs et les coupes qui feront sensation cette saison estivale.",
    content: `
      <p>L'été 2026 s'annonce riche en couleurs et en innovations pour le polo, cette pièce iconique du vestiaire masculin et féminin. Cette saison, les créateurs revisitent ce classique avec audace tout en préservant son élégance intemporelle.</p>
      
      <h2>Les couleurs de la saison</h2>
      <p>Le vert émeraude domine les collections, rappelant les origines sportives du polo tout en apportant une touche de fraîcheur contemporaine. Les tons pastel, notamment le lavande et le rose poudré, séduisent également les amateurs de style raffiné.</p>
      
      <h2>Les nouvelles coupes</h2>
      <p>La coupe oversize continue sa progression, offrant un confort optimal sans sacrifier l'allure. Pour les puristes, la coupe slim reste une valeur sûre, sublimant la silhouette avec élégance.</p>
      
      <h2>Les matières innovantes</h2>
      <p>Le coton biologique et les fibres recyclées s'imposent comme les matières de choix pour une mode plus responsable. Ces tissus techniques offrent respirabilité et durabilité, parfaits pour les journées chaudes.</p>
    `,
    image: "/images/ePZp9dy8CVU1.jpg",
    author: "Marie Dupont",
    date: "2026-01-10",
    category: "lifestyle",
    readTime: 5
  },
  {
    id: 2,
    title: "Comment choisir le polo parfait pour homme",
    slug: "choisir-polo-parfait-homme",
    excerpt: "Guide complet pour trouver le polo qui correspond à votre morphologie et votre style.",
    content: `
      <p>Le polo est bien plus qu'un simple vêtement : c'est un symbole d'élégance décontractée qui traverse les décennies sans prendre une ride. Mais comment choisir celui qui vous mettra parfaitement en valeur ?</p>
      
      <h2>Connaître sa morphologie</h2>
      <p>La première étape consiste à identifier votre type de silhouette. Les hommes aux épaules larges privilégieront une coupe regular, tandis que les silhouettes plus fines opteront pour un fit ajusté.</p>
      
      <h2>La qualité du tissu</h2>
      <p>Un polo de qualité se reconnaît à son piqué de coton dense et régulier. Le grammage idéal se situe entre 180 et 220 g/m² pour un équilibre parfait entre légèreté et tenue.</p>
      
      <h2>Les détails qui comptent</h2>
      <p>Portez attention au col : il doit rester structuré même après plusieurs lavages. Les boutons en nacre véritable sont le signe d'une fabrication soignée.</p>
    `,
    image: "/images/50rRB5vShaGL.webp",
    author: "Thomas Martin",
    date: "2026-01-05",
    category: "homme",
    readTime: 4
  },
  {
    id: 3,
    title: "La collection femme printemps-été",
    slug: "collection-femme-printemps-ete",
    excerpt: "Plongez dans l'univers coloré et raffiné de notre nouvelle collection féminine.",
    content: `
      <p>La nouvelle collection printemps-été célèbre la femme moderne, active et élégante. Des pièces pensées pour accompagner toutes les occasions, du bureau au week-end.</p>
      
      <h2>L'esprit de la collection</h2>
      <p>Cette saison, nous avons puisé notre inspiration dans les jardins méditerranéens. Les imprimés floraux côtoient les unis sophistiqués dans une palette de verts, de roses et de blancs lumineux.</p>
      
      <h2>Les pièces phares</h2>
      <p>Le polo slim fit en coton stretch s'impose comme l'incontournable de la saison. Disponible en huit coloris, il se porte aussi bien avec un jean qu'avec une jupe plissée.</p>
      
      <h2>Les accessoires</h2>
      <p>Complétez votre look avec nos nouveaux sacs en toile et nos foulards en soie, parfaits pour apporter une touche finale à vos tenues.</p>
    `,
    image: "/images/EtcfXrS7ZrMF.jpg",
    author: "Sophie Laurent",
    date: "2025-12-28",
    category: "femme",
    readTime: 3
  },
  {
    id: 4,
    title: "Mode enfant : allier style et confort",
    slug: "mode-enfant-style-confort",
    excerpt: "Nos conseils pour habiller vos enfants avec élégance sans compromettre leur liberté de mouvement.",
    content: `
      <p>Habiller les enfants peut être un véritable défi : comment concilier leur besoin de bouger librement avec votre envie de les voir bien habillés ? Voici nos conseils d'experts.</p>
      
      <h2>Le choix des matières</h2>
      <p>Privilégiez le coton 100% naturel, doux pour la peau sensible des enfants et facile d'entretien. Les tissus stretch offrent une liberté de mouvement appréciable.</p>
      
      <h2>Les coupes adaptées</h2>
      <p>Optez pour des coupes légèrement amples qui permettent aux enfants de jouer sans être gênés. Les polos à manches courtes sont parfaits pour la belle saison.</p>
      
      <h2>L'entretien facile</h2>
      <p>Nos vêtements enfant sont conçus pour résister aux lavages fréquents tout en conservant leurs couleurs et leur forme. Un atout indispensable pour les parents !</p>
    `,
    image: "/images/7cm191NzGPL2.jpg",
    author: "Claire Petit",
    date: "2025-12-20",
    category: "enfant",
    readTime: 4
  },
  {
    id: 5,
    title: "L'histoire du polo : de René Lacoste à aujourd'hui",
    slug: "histoire-polo-rene-lacoste",
    excerpt: "Retour sur l'évolution d'un vêtement devenu iconique dans le monde de la mode.",
    content: `
      <p>Le polo tel que nous le connaissons aujourd'hui est né d'une révolution sportive. Retour sur l'histoire fascinante de ce vêtement qui a conquis le monde entier.</p>
      
      <h2>Les origines sportives</h2>
      <p>Dans les années 1920, les joueurs de tennis portaient des chemises à manches longues peu pratiques. C'est en cherchant une alternative plus confortable que le polo moderne a vu le jour.</p>
      
      <h2>L'innovation du piqué de coton</h2>
      <p>Le tissu piqué, avec sa texture caractéristique en nid d'abeille, offre une respirabilité exceptionnelle. Cette innovation technique a révolutionné le confort des sportifs.</p>
      
      <h2>Du court au quotidien</h2>
      <p>Progressivement, le polo a quitté les terrains de sport pour devenir un basique du vestiaire masculin et féminin, symbole d'une élégance décontractée universelle.</p>
    `,
    image: "/images/ksTrtKA78eBg.jpg",
    author: "Jean-Pierre Blanc",
    date: "2025-12-15",
    category: "lifestyle",
    readTime: 6
  }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(p => p.slug === slug);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  if (category === 'all') return blogPosts;
  return blogPosts.filter(p => p.category === category);
};

export const getRecentPosts = (count: number = 3): BlogPost[] => {
  return [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, count);
};
