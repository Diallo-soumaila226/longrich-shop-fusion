export const categories = [
  {
    id: 'all',
    name: 'Tous les produits',
    icon: 'LayoutGrid',
    description: 'Découvrez tous nos produits.'
  },
  {
    id: 'hygiene-buccale',
    name: 'Hygiène bucco-dentaire',
    icon: 'Smile',
    description: 'Dentifrices et soins buccaux.'
  },
  {
    id: 'savons-nettoyants',
    name: 'Savons et nettoyants',
    icon: 'Droplets',
    description: 'Savons et produits nettoyants.'
  },
  {
    id: 'soins-visage',
    name: 'Soins du visage',
    icon: 'Sparkles',
    description: 'Produits pour les soins du visage.'
  },
  {
    id: 'soins-corps',
    name: 'Soins du corps',
    icon: 'Heart',
    description: 'Produits de beauté et de soin du corps.'
  },
  {
    id: 'soins-cheveux',
    name: 'Soins des cheveux',
    icon: 'Wind',
    description: 'Produits capillaires.'
  },
  {
    id: 'nutrition',
    name: 'Nutrition et compléments',
    icon: 'Apple',
    description: 'Produits nutritionnels.'
  },
  {
    id: 'the-boissons',
    name: 'Thés et boissons',
    icon: 'Coffee',
    description: 'Thés et boissons.'
  },
  {
    id: 'hygiene-intime',
    name: 'Hygiène intime',
    icon: 'Flower2',
    description: 'Produits d’hygiène personnelle.'
  },
  {
    id: 'bebe-famille',
    name: 'Bébé et famille',
    icon: 'Baby',
    description: 'Produits pour toute la famille.'
  },
  {
    id: 'maison',
    name: 'Maison et entretien',
    icon: 'House',
    description: 'Produits pour la maison.'
  },
  {
    id: 'bien-etre',
    name: 'Bien-être et accessoires',
    icon: 'Leaf',
    description: 'Produits complémentaires.'
  }
];

export function getCategoryName(categoryId) {
  return categories.find(
    category => category.id === categoryId
  )?.name || 'Autres produits';
    }
