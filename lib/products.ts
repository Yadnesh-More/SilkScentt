export interface Ingredient {
  name: string;
  benefit: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  shortDescription: string;
  type: 'soap' | 'bodywash';
  skinType: string[];
  image: string;
  ingredients: Ingredient[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 'charcoal-detox',
    name: 'Charcoal Detox Bar',
    price: 599,
    description: 'A purifying bar soap infused with activated charcoal to draw out impurities and toxins. Perfect for oily or acne-prone skin, this luxurious cleanser leaves your skin feeling refreshed and deeply cleansed.',
    shortDescription: 'Deep cleansing activated charcoal soap',
    type: 'soap',
    skinType: ['oily', 'acne-prone', 'combination'],
    image: '/images/charcoal-soap.jpg',
    ingredients: [
      { name: 'Activated Charcoal', benefit: 'Draws out impurities and toxins from deep within pores', icon: 'sparkles' },
      { name: 'Tea Tree Oil', benefit: 'Natural antibacterial properties that fight acne', icon: 'leaf' },
      { name: 'Shea Butter', benefit: 'Moisturizes without clogging pores', icon: 'droplet' },
      { name: 'Eucalyptus', benefit: 'Refreshing scent with antimicrobial benefits', icon: 'wind' },
    ],
    featured: true,
  },
  {
    id: 'sandalwood-calm',
    name: 'Sandalwood Serenity',
    price: 749,
    description: 'Luxurious sandalwood and vanilla blend creates a calming, spa-like experience. This artisanal soap soothes sensitive skin while enveloping you in a warm, woody fragrance that lingers beautifully.',
    shortDescription: 'Calming sandalwood and vanilla blend',
    type: 'soap',
    skinType: ['sensitive', 'dry', 'normal'],
    image: '/images/sandalwood-soap.jpg',
    ingredients: [
      { name: 'Sandalwood Oil', benefit: 'Calming aromatherapy with skin-soothing properties', icon: 'moon' },
      { name: 'Vanilla Extract', benefit: 'Antioxidant-rich with a warm, comforting scent', icon: 'flower' },
      { name: 'Coconut Oil', benefit: 'Deep hydration and natural cleansing', icon: 'droplet' },
      { name: 'Oatmeal', benefit: 'Gentle exfoliation for sensitive skin', icon: 'grain' },
    ],
    featured: true,
  },
  {
    id: 'rose-radiance',
    name: 'Rose Radiance',
    price: 849,
    description: 'Infused with real rose petals and rosehip oil, this elegant bar delivers antioxidant protection while hydrating and brightening your complexion. A truly indulgent skincare experience.',
    shortDescription: 'Brightening rose petal luxury soap',
    type: 'soap',
    skinType: ['dry', 'mature', 'normal'],
    image: '/images/rose-soap.jpg',
    ingredients: [
      { name: 'Rose Petals', benefit: 'Natural fragrance with anti-inflammatory properties', icon: 'flower' },
      { name: 'Rosehip Oil', benefit: 'Rich in vitamins A and C for skin renewal', icon: 'sparkles' },
      { name: 'Glycerin', benefit: 'Locks in moisture for supple skin', icon: 'droplet' },
      { name: 'Vitamin E', benefit: 'Powerful antioxidant protection', icon: 'shield' },
    ],
    featured: true,
  },
  {
    id: 'lavender-dreams',
    name: 'Lavender Dreams Body Wash',
    price: 999,
    description: 'A silky body wash infused with French lavender and chamomile to calm the senses and nourish your skin. Perfect for your evening ritual, this gentle cleanser promotes relaxation and restful sleep.',
    shortDescription: 'Relaxing lavender and chamomile body wash',
    type: 'bodywash',
    skinType: ['all', 'sensitive', 'normal'],
    image: '/images/lavender-bodywash.jpg',
    ingredients: [
      { name: 'French Lavender', benefit: 'Promotes relaxation and reduces stress', icon: 'moon' },
      { name: 'Chamomile Extract', benefit: 'Soothes irritation and calms skin', icon: 'flower' },
      { name: 'Aloe Vera', benefit: 'Hydrates and heals dry skin', icon: 'leaf' },
      { name: 'Jojoba Oil', benefit: 'Balances natural oil production', icon: 'droplet' },
    ],
    featured: true,
  },
  {
    id: 'citrus-burst',
    name: 'Citrus Burst Body Wash',
    price: 899,
    description: 'Energizing blend of grapefruit, orange, and lemon essential oils to invigorate your morning routine. This refreshing body wash awakens your senses while vitamin C brightens your skin.',
    shortDescription: 'Energizing citrus blend body wash',
    type: 'bodywash',
    skinType: ['oily', 'combination', 'normal'],
    image: '/images/citrus-bodywash.jpg',
    ingredients: [
      { name: 'Grapefruit Oil', benefit: 'Uplifting scent with antiseptic properties', icon: 'sun' },
      { name: 'Sweet Orange', benefit: 'Brightens skin and boosts mood', icon: 'sparkles' },
      { name: 'Lemon Extract', benefit: 'Natural astringent and skin clarifier', icon: 'zap' },
      { name: 'Vitamin C', benefit: 'Antioxidant that promotes collagen production', icon: 'shield' },
    ],
    featured: true,
  },
  {
    id: 'honey-oat',
    name: 'Honey Oat Nourish Bar',
    price: 549,
    description: 'A gentle, moisturizing bar perfect for sensitive skin. Raw honey and colloidal oatmeal work together to soothe, hydrate, and protect delicate skin from environmental stressors.',
    shortDescription: 'Gentle honey and oat bar for sensitive skin',
    type: 'soap',
    skinType: ['sensitive', 'dry', 'eczema-prone'],
    image: '/images/honey-soap.jpg',
    ingredients: [
      { name: 'Raw Honey', benefit: 'Natural humectant with antibacterial properties', icon: 'droplet' },
      { name: 'Colloidal Oatmeal', benefit: 'Soothes irritation and eczema', icon: 'grain' },
      { name: 'Milk Proteins', benefit: 'Nourishes and softens skin', icon: 'sparkles' },
      { name: 'Cocoa Butter', benefit: 'Rich moisturizer for lasting hydration', icon: 'leaf' },
    ],
    featured: false,
  },
  {
    id: 'oud-mystique',
    name: 'Oud Mystique',
    price: 1299,
    description: 'Our most luxurious offering featuring rare oud wood and amber. This sophisticated bar creates an unforgettable sensory experience while nourishing your skin with precious botanical oils.',
    shortDescription: 'Premium oud and amber luxury bar',
    type: 'soap',
    skinType: ['all', 'normal', 'dry'],
    image: '/images/oud-soap.jpg',
    ingredients: [
      { name: 'Oud Wood', benefit: 'Rare, sophisticated scent with grounding properties', icon: 'moon' },
      { name: 'Amber Resin', benefit: 'Warm, sensual notes with skin-softening benefits', icon: 'sparkles' },
      { name: 'Argan Oil', benefit: 'Liquid gold for deep nourishment', icon: 'droplet' },
      { name: 'Saffron', benefit: 'Brightens and evens skin tone', icon: 'flower' },
    ],
    featured: false,
  },
  {
    id: 'ocean-mist',
    name: 'Ocean Mist Body Wash',
    price: 949,
    description: 'Capture the essence of the sea with this invigorating body wash. Sea minerals and kelp extract detoxify while the fresh aquatic scent transports you to a coastal paradise.',
    shortDescription: 'Refreshing sea mineral body wash',
    type: 'bodywash',
    skinType: ['all', 'oily', 'combination'],
    image: '/images/ocean-bodywash.jpg',
    ingredients: [
      { name: 'Sea Minerals', benefit: 'Detoxifies and remineralizes skin', icon: 'droplet' },
      { name: 'Kelp Extract', benefit: 'Rich in nutrients for skin health', icon: 'leaf' },
      { name: 'Blue Tansy', benefit: 'Calms inflammation and redness', icon: 'flower' },
      { name: 'Sea Salt', benefit: 'Natural exfoliant for smooth skin', icon: 'sparkles' },
    ],
    featured: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya M.',
    location: 'Mumbai, MH',
    text: 'SilkScent has completely transformed my skincare routine. The Sandalwood Serenity bar is absolutely divine - my skin has never felt so luxurious.',
    rating: 5,
    product: 'Sandalwood Serenity',
  },
  {
    id: 2,
    name: 'Arjun T.',
    location: 'Bangalore, KA',
    text: 'As someone with sensitive skin, finding the right products has always been a challenge. The Honey Oat bar is gentle yet effective. Worth every rupee.',
    rating: 5,
    product: 'Honey Oat Nourish Bar',
  },
  {
    id: 3,
    name: 'Ananya L.',
    location: 'Delhi, DL',
    text: 'The attention to detail in every SilkScent product is remarkable. The packaging alone feels like receiving a gift. The Oud Mystique is my absolute favorite.',
    rating: 5,
    product: 'Oud Mystique',
  },
  {
    id: 4,
    name: 'Rahul R.',
    location: 'Hyderabad, TS',
    text: 'I was skeptical about premium soaps, but SilkScent converted me. The Charcoal Detox bar cleared my skin in weeks. True luxury that delivers results.',
    rating: 5,
    product: 'Charcoal Detox Bar',
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductsByType(type: 'soap' | 'bodywash'): Product[] {
  return products.filter(p => p.type === type);
}

export function getProductsBySkinType(skinType: string): Product[] {
  return products.filter(p => p.skinType.includes(skinType));
}
