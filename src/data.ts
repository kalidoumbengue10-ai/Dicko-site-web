import { Service, Project, FAQItem, Testimonial } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'portes',
    title: 'Portes en Aluminium',
    description: 'Des portes d’entrée solides, élégantes et résistantes au temps.',
    details: [
      'Portes battantes ou coulissantes sur mesure',
      'Intégration de verre de sécurité (simple ou double vitrage)',
      'Serrures multipoints pour une sécurité renforcée',
      'Finition laquée haute résistance (Gris anthracite, Blanc, Bronze)'
    ],
    imageUrl: '/src/assets/images/porte_aluminium_1784138419865.jpg',
    iconName: 'DoorClosed'
  },
  {
    id: 'fenetres',
    title: 'Fenêtres Coulissantes',
    description: 'Des ouvertures fluides et étanches pour maximiser la lumière naturelle.',
    details: [
      'Fenêtres coulissantes 2, 3 ou 4 vantaux',
      'Châssis oscillo-battants ou à soufflet',
      'Joints d’étanchéité de haute performance contre la poussière et la pluie',
      'Moustiquaires intégrées de qualité supérieure'
    ],
    imageUrl: '/src/assets/images/fenetre_aluminium_1784138434890.jpg',
    iconName: 'Layout'
  },
  {
    id: 'vitrines',
    title: 'Vitrines de Magasin',
    description: 'Donnez une allure moderne et sécurisée à votre espace commercial.',
    details: [
      'Vitrages de grande dimension pour une visibilité optimale',
      'Profilés renforcés pour supporter les charges de vent et d’usage',
      'Portes automatiques ou manuelles à grand passage',
      'Systèmes de verrouillage de sécurité commerciale'
    ],
    imageUrl: '/src/assets/images/vitrine_magasin_1784138449224.jpg',
    iconName: 'Store'
  },
  {
    id: 'garde-corps',
    title: 'Garde-Corps et Balustrades',
    description: 'Sécurisez vos balcons et escaliers sans masquer la vue.',
    details: [
      'Garde-corps en profilé d’aluminium poli ou anodisé',
      'Remplissage en verre trempé feuilleté de sécurité',
      'Fixation solide au sol ou en applique (nez de dalle)',
      'Designs épurés conformes aux normes de sécurité'
    ],
    imageUrl: '/src/assets/images/garde_corps_1784138467976.jpg',
    iconName: 'Shield'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj1',
    title: 'Vitrine Commerciale Moderne - Pharmacie du Centre',
    category: 'vitrines',
    location: 'Quartier Sikilo, Kolda',
    imageUrl: '/src/assets/images/vitrine_magasin_1784138449224.jpg',
    description: 'Remplacement d’une ancienne façade en fer par une structure moderne en aluminium laqué noir avec portes à ouverture facile et verre feuilleté anti-effraction.',
    dimensions: 'L 6.20m x H 3.10m',
    year: '2025'
  },
  {
    id: 'proj2',
    title: 'Porte d’Entrée Vitrée Pivotante - Villa Privée',
    category: 'portes',
    location: 'Quartier Bouna, Kolda',
    imageUrl: '/src/assets/images/porte_aluminium_1784138419865.jpg',
    description: 'Installation d’une porte d’entrée monumentale à pivot en aluminium gris anthracite avec imposte vitrée latérale pour un apport maximal de clarté.',
    dimensions: 'L 1.80m x H 2.40m',
    year: '2026'
  },
  {
    id: 'proj3',
    title: 'Baies Vitrées Coulissantes - Résidence Moderne',
    category: 'fenetres',
    location: 'Quartier Sare Moussa, Kolda',
    imageUrl: '/src/assets/images/fenetre_aluminium_1784138434890.jpg',
    description: 'Série de baies vitrées coulissantes à 3 rails pour s’ouvrir entièrement sur la terrasse. Verre teinté pour une meilleure régulation thermique.',
    dimensions: 'Trois blocs de L 3.50m x H 2.20m',
    year: '2025'
  },
  {
    id: 'proj4',
    title: 'Rampes et Garde-Corps - Siège Administratif',
    category: 'garde-corps',
    location: 'Centre-Ville, Kolda',
    imageUrl: '/src/assets/images/garde_corps_1784138467976.jpg',
    description: 'Pose de balustrades en profilés d’aluminium satiné et verre trempé sur l’escalier central et la terrasse extérieure d’un bâtiment de bureaux.',
    dimensions: '42 mètres linéaires',
    year: '2025'
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Faites-vous les prises de mesures sur place ?',
    answer: 'Oui, absolument ! Pour tous les projets de fabrication, notre équipe se déplace directement sur votre chantier ou votre local à Kolda et ses environs pour vérifier les mesures exactes. C’est la garantie d’un ouvrage parfaitement ajusté.'
  },
  {
    id: 'faq2',
    question: 'Réalisez-vous les vitrines de magasins ?',
    answer: 'Oui, c’est l’une de nos grandes spécialités. Nous concevons et posons des façades complètes en aluminium et verre pour boutiques, pharmacies, bureaux, agences et salons à Kolda pour leur donner une visibilité moderne et professionnelle.'
  },
  {
    id: 'faq3',
    question: 'Travaillez-vous uniquement sur mesure ?',
    answer: 'Chaque bâtiment est unique, c’est pourquoi la totalité de nos réalisations est fabriquée sur mesure. Vous pouvez choisir les dimensions exactes, le type d’ouverture, le type de vitrage et la couleur de finition de vos cadres en aluminium.'
  },
  {
    id: 'faq4',
    question: 'Puis-je envoyer une photo de mon projet par WhatsApp ?',
    answer: 'Oui ! C’est le moyen le plus simple et le plus rapide pour commencer. Envoyez-nous des photos de votre ouverture actuelle, de vos plans ou d’un modèle qui vous inspire. Nous pourrons alors analyser votre besoin et vous recontacter.'
  },
  {
    id: 'faq5',
    question: 'Quel est le délai moyen de fabrication ?',
    answer: 'Le délai varie selon la complexité et la quantité d’ouvrages (généralement entre 5 et 15 jours). Lors de la validation de votre devis gratuit, nous vous indiquons une date d’installation précise que nous nous engageons à respecter.'
  },
  {
    id: 'faq6',
    question: 'Intervenez-vous en dehors de Kolda ?',
    answer: 'Kolda est notre zone principale d’intervention. Cependant, nous nous déplaçons régulièrement pour des chantiers importants dans la région de la Casamance (Sédhiou, Ziguinchor, etc.) après étude de faisabilité.'
  },
  {
    id: 'faq7',
    question: 'Le devis est-il gratuit et sans engagement ?',
    answer: 'Oui, l’étude de votre projet et l’établissement de votre devis initial sont 100% gratuits et sans aucun engagement. Vous savez exactement combien coûte votre projet avant de lancer les travaux.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test1',
    name: 'Moussa Diallo',
    role: 'Pharmacien Titulaire',
    location: 'Pharmacie de Kolda',
    rating: 5,
    content: 'Dicko Aluminium a transformé la devanture de ma pharmacie. L’installation est propre, moderne et sécurisée. Les clients remarquent la différence. Un travail de professionnel, rare et très sérieux à Kolda !',
    projectType: 'Vitrine de Magasin'
  },
  {
    id: 'test2',
    name: 'Awa Souané',
    role: 'Propriétaire',
    location: 'Quartier Sikilo',
    rating: 5,
    content: 'J’ai fait poser des fenêtres coulissantes avec moustiquaire intégrée pour toute ma maison en construction. Plus de poussière, finis les moustiques, et la manœuvre des fenêtres est d’une fluidité incroyable. Je recommande vivement !',
    projectType: 'Fenêtres Coulissantes'
  },
  {
    id: 'test3',
    name: 'Ibrahima Baldé',
    role: 'Entrepreneur BTP',
    location: 'Kolda Centre',
    rating: 5,
    content: 'En tant que maître d’œuvre, je cherche des partenaires fiables. L’équipe de Dicko Aluminium respecte les côtes au millimètre et respecte les délais. Leurs garde-corps en verre sur notre dernier projet sont impeccables.',
    projectType: 'Garde-Corps et Escaliers'
  }
];
