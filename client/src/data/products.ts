export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  benefits: string[];
  price: string;
  image: string;
  available: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: 'wines',
    name: 'Premium Wines',
    description: 'Exquisite collection of fine wines from around the world',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/wine-category-mbtiFkSaAfMXaVvy3kSdnN.webp'
  },
  {
    id: 'spirits',
    name: 'Rare Spirits',
    description: 'Premium whiskey, cognac, vodka, and gin selections',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/spirits-category-PuaAbikX4HMgsMYfnQUJsu.webp'
  },
  {
    id: 'beverages',
    name: 'Premium Beverages',
    description: 'Health drinks, energy drinks, yogurt drinks, and bottled water',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/beverages-category-WiZ7jWzdc7Cde6d8bMSJg8.webp'
  }
];

export const products: Product[] = [
  // Wines
  {
    id: 'wine-001',
    name: 'Château Lafite Rothschild 2018',
    category: 'wines',
    description: 'Exceptional Bordeaux wine with complex flavors and elegant finish',
    benefits: ['Premium quality', 'Aged to perfection', 'Nationwide delivery', 'Authentic certification'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-chateau-lafite-TwBZFePAR2dqT39Xm39eB5.webp',
    available: true
  },
  {
    id: 'wine-002',
    name: 'Barolo DOCG Reserve',
    category: 'wines',
    description: 'Italian masterpiece with rich tannins and deep ruby color',
    benefits: ['Premium Italian wine', 'Full-bodied', 'Perfect for special occasions', 'Certified authentic'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-barolo-dFHuQW6sdBFVDucTW55TeQ.webp',
    available: true
  },
  {
    id: 'wine-003',
    name: 'Champagne Bollinger',
    category: 'wines',
    description: 'Prestigious French champagne with exquisite bubbles and taste',
    benefits: ['Luxury champagne', 'Celebration worthy', 'Premium quality', 'Fast nationwide delivery'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-champagne-bollinger-cReGHh5PbMB7ioqZjy3Con.webp',
    available: true
  },

  // Spirits
  {
    id: 'spirit-001',
    name: 'The Macallan 18 Year Old',
    category: 'spirits',
    description: 'Premium single malt Scotch whiskey with smooth finish',
    benefits: ['Premium whiskey', 'Aged 18 years', 'Smooth taste', 'Luxury packaging'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-macallan-KaRpVbGRFWCN4rmMJuHBFH.webp',
    available: true
  },
  {
    id: 'spirit-002',
    name: 'Courvoisier XO Cognac',
    category: 'spirits',
    description: 'Exceptional French cognac with rich amber color',
    benefits: ['Premium cognac', 'Rich flavor profile', 'Perfect for connoisseurs', 'Authentic import'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-courvoisier-7dUCQPnqtLa9JFH6Pq8hrd.webp',
    available: true
  },
  {
    id: 'spirit-003',
    name: 'Belvedere Vodka',
    category: 'spirits',
    description: 'Premium Polish vodka with crystal clear purity',
    benefits: ['Premium vodka', 'Ultra-smooth', 'Perfect for cocktails', 'Luxury brand'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-belvedere-c8nGe6i7ftUN3yR3UbrDha.webp',
    available: true
  },
  {
    id: 'spirit-004',
    name: 'Hendrick\'s Gin',
    category: 'spirits',
    description: 'Distinctive Scottish gin with cucumber infusion',
    benefits: ['Premium gin', 'Unique flavor', 'Perfect for gin lovers', 'Artisanal quality'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-hendricks-5RFkGn3bZh8T7F6qf3DgXa.webp',
    available: true
  },

  // Beverages
  {
    id: 'bev-001',
    name: 'Vitamilk Soy Milk',
    category: 'beverages',
    description: 'Premium soy milk rich in nutrients and protein',
    benefits: ['High protein content', 'Natural ingredients', 'Nationwide delivery', 'Affordable luxury'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-vitamilk-bcZ66xzDEXwK56Y8brTwWM.webp',
    available: true
  },
  {
    id: 'bev-002',
    name: 'Red Bull Energy Drink',
    category: 'beverages',
    description: 'Premium energy drink for active lifestyle',
    benefits: ['Energy boost', 'Premium quality', 'Fast delivery', 'Trusted brand'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-redbull-Epr4wHLQR83F5muaXkf9sd.webp',
    available: true
  },
  {
    id: 'bev-003',
    name: 'Evian Natural Mineral Water',
    category: 'beverages',
    description: 'Premium bottled water from French Alps',
    benefits: ['Pure mineral water', 'Premium source', 'Healthy hydration', 'Eco-friendly packaging'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-evian-XTcjn4LaReTdbh2tfciTvT.webp',
    available: true
  },
  {
    id: 'bev-004',
    name: 'Oishi Soft Drink',
    category: 'beverages',
    description: 'Premium soft drink with natural flavors',
    benefits: ['Refreshing taste', 'Premium quality', 'Natural ingredients', 'Available nationwide'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-oishi-GbvUAziEpir2MSZPvtzz7M.webp',
    available: true
  },
  {
    id: 'bev-005',
    name: 'Yogurt Drink - Mixed Berry',
    category: 'beverages',
    description: 'Premium yogurt drink with probiotics',
    benefits: ['Probiotic rich', 'Healthy choice', 'Delicious taste', 'Premium quality'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-yogurt-eCsVzchG7dB2AFrgcEaSUY.webp',
    available: true
  },
  {
    id: 'bev-006',
    name: 'Celsius Energy Drink',
    category: 'beverages',
    description: 'Premium fitness energy drink with metabolism support',
    benefits: ['Metabolism boost', 'Fitness drink', 'Premium quality', 'Trusted by athletes'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-celsius-7WSYecAcREaBkEoVmNKxwK.webp',
    available: true
  },
  {
    id: 'bev-007',
    name: 'Black Bullet Energy Drink',
    category: 'beverages',
    description: 'Premium energy drink with powerful boost',
    benefits: ['Powerful energy', 'Premium formula', 'Fast delivery', 'Quality assured'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-black-bullet-eDf6pcCpdouQShyGHymmN5.webp',
    available: true
  },
  {
    id: 'bev-008',
    name: 'Blue Bullet Energy Drink',
    category: 'beverages',
    description: 'Premium energy drink with refreshing taste',
    benefits: ['Refreshing energy', 'Premium quality', 'Nationwide delivery', 'Trusted brand'],
    price: 'Contact for pricing',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/product-blue-bullet-7yBG3AqgeqYKAgnQqkzUza.webp',
    available: true
  }
];

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.category === categoryId);
}

export function getProductById(productId: string): Product | undefined {
  return products.find(p => p.id === productId);
}

export function getCategoryById(categoryId: string): Category | undefined {
  return categories.find(c => c.id === categoryId);
}
