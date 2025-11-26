
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageId: string;
  rating: number;
  featured: boolean;
  specs: { [key: string]: string };
}

export interface Category {
  id: string;
  name: string;
  imageId: string;
}

const products: Product[] = [
  {
    id: '1',
    slug: 'chaise-design-moderne',
    name: 'Chaise Design Moderne',
    category: 'Accueil',
    price: 129.99,
    description: "Une chaise au design épuré et moderne, parfaite pour n'importe quelle pièce de votre maison. Confort et style réunis.",
    imageId: 'chair-1',
    rating: 4.8,
    featured: true,
    specs: {
      Matériau: 'Bois de hêtre, tissu',
      Dimensions: '80cm x 50cm x 55cm',
      Poids: '7kg',
      Couleurs: 'Gris, Bleu, Vert',
    },
  },
  {
    id: '2',
    slug: 't-shirt-en-coton-bio',
    name: 'T-Shirt en Coton Bio',
    category: 'Mode',
    price: 29.99,
    description: 'Un T-shirt doux et confortable, fabriqué à partir de 100% coton biologique. Un essentiel de toute garde-robe.',
    imageId: 'tshirt-1',
    rating: 4.9,
    featured: true,
    specs: {
      Matériau: '100% Coton Biologique',
      Tailles: 'S, M, L, XL',
      Entretien: 'Lavage en machine à 30°C',
      Origine: 'Commerce équitable',
    },
  },
  {
    id: '3',
    slug: 'arrosoir-design',
    name: 'Arrosoir Design',
    category: 'Jardin',
    price: 45.5,
    description: "Un arrosoir élégant et fonctionnel pour prendre soin de vos plantes avec style. Fabriqué en acier inoxydable durable.",
    imageId: 'watering-can-1',
    rating: 4.7,
    featured: true,
    specs: {
      Matériau: 'Acier inoxydable',
      Capacité: '1.5L',
      Dimensions: '38cm x 13cm x 19cm',
      Finition: 'Brossé',
    },
  },
  {
    id: '4',
    slug: 'puzzle-en-bois-animaux',
    name: 'Puzzle en Bois Animaux',
    category: 'Jouets',
    price: 24.9,
    description: "Un puzzle en bois coloré et éducatif pour les enfants. Aide à développer la motricité fine et la reconnaissance des formes.",
    imageId: 'puzzle-1',
    rating: 4.9,
    featured: true,
    specs: {
      Matériau: 'Bois certifié FSC',
      Pièces: '26 pièces',
      'Âge recommandé': '3 ans et plus',
      Dimensions: '30cm x 22cm',
    },
  },
  {
    id: '5',
    slug: 'lampe-de-bureau-led',
    name: 'Lampe de Bureau LED',
    category: 'Accueil',
    price: 79.0,
    description: 'Éclairez votre espace de travail avec cette lampe de bureau LED moderne. Luminosité et température de couleur réglables.',
    imageId: 'lamp-1',
    rating: 4.6,
    featured: false,
    specs: {
      Technologie: 'LED',
      'Flux lumineux': '800 lumens',
      'Température de couleur': '2700K - 6500K',
      Matériau: 'Aluminium, ABS',
    },
  },
  {
    id: '6',
    slug: 'sac-a-dos-urbain',
    name: 'Sac à Dos Urbain',
    category: 'Mode',
    price: 89.99,
    description: 'Le compagnon idéal pour vos déplacements quotidiens. Spacieux, durable et résistant à l\'eau.',
    imageId: 'backpack-1',
    rating: 4.8,
    featured: false,
    specs: {
      Capacité: '25L',
      Matériau: 'Nylon recyclé',
      'Compartiment ordinateur': 'Jusqu\'à 15 pouces',
      Poids: '0.8kg',
    },
  },
  {
    id: '7',
    slug: 'kit-de-jardinage-pour-debutants',
    name: 'Kit de Jardinage pour Débutants',
    category: 'Jardin',
    price: 39.9,
    description: 'Tout ce dont vous avez besoin pour commencer votre propre jardin. Comprend des outils, des graines et un guide.',
    imageId: 'gardening-kit-1',
    rating: 4.7,
    featured: false,
    specs: {
      Inclus: 'Transplantoir, râteau, graines (basilic, menthe)',
      Matériaux: 'Acier inoxydable, bois',
      Guide: 'Guide de 20 pages inclus',
      Emballage: 'Boîte cadeau recyclée',
    },
  },
  {
    id: '8',
    slug: 'jeu-de-construction-creatif',
    name: 'Jeu de Construction Créatif',
    category: 'Jouets',
    price: 59.99,
    description: "Libérez l'imagination de votre enfant avec cet ensemble de construction de 300 pièces. Des possibilités infinies.",
    imageId: 'building-blocks-1',
    rating: 4.9,
    featured: false,
    specs: {
      Pièces: '300 pièces de formes variées',
      Matériau: 'Plastique ABS non toxique',
      'Âge recommandé': '4 ans et plus',
      Rangement: 'Boîte de rangement incluse',
    },
  },
];

const categories: Category[] = [
  { id: '1', name: 'Accueil', imageId: 'category-home' },
  { id: '2', name: 'Mode', imageId: 'category-fashion' },
  { id: '3', name: 'Jardin', imageId: 'category-garden' },
  { id: '4', name: 'Jouets', imageId: 'category-toys' },
];

export function getProducts(): Product[] {
  return products;
}

export function getCategories(): Category[] {
  return categories;
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCartItems() {
  return [
    { product: products[0], quantity: 1 },
    { product: products[2], quantity: 2 },
  ];
}

export function getWishlistItems() {
  return [products[1], products[3]];
}
