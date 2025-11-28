import type { Product, Category, User, Address, Order } from './types';

export const categories: Category[] = [
  { id: '1', slug: 'vases', name: 'Vases', imageId: 'category-vases' },
  { id: '2', slug: 'textiles', name: 'Textiles', imageId: 'category-textiles' },
  { id: '3', slug: 'lighting', name: 'Lighting', imageId: 'category-lighting' },
  { id: '4', slug: 'decor', name: 'Decor', imageId: 'category-decor' },
];

export const products: Product[] = [
  { id: '1', slug: 'elegant-ceramic-vase', name: 'Elegant Ceramic Vase', description: 'A beautifully crafted ceramic vase, perfect for any minimalist interior. Its matte finish and subtle curves add a touch of modern elegance.', price: 45.00, category: 'vases', imageId: 'product-vase-1' },
  { id: '2', slug: 'soft-linen-cushion', name: 'Soft Linen Cushion', description: 'Add comfort and style to your sofa with this soft linen cushion. Available in a range of neutral tones to complement your decor.', price: 29.99, category: 'textiles', imageId: 'product-cushion-1' },
  { id: '3', slug: 'minimalist-table-lamp', name: 'Minimalist Table Lamp', description: 'Illuminate your space with this minimalist table lamp. Featuring a natural wooden base and a simple linen shade.', price: 75.50, category: 'lighting', imageId: 'product-lamp-1' },
  { id: '4', slug: 'brass-frame-wall-mirror', name: 'Brass Frame Wall Mirror', description: 'A chic and stylish round wall mirror with a thin brass frame. Perfect for entryways, bathrooms, or as a statement piece.', price: 120.00, category: 'decor', imageId: 'product-mirror-1' },
  { id: '5', slug: 'modern-ceramic-planters', name: 'Modern Ceramic Planters', description: 'A set of two modern ceramic planters with clean lines and a smooth finish. Ideal for housing your favorite indoor plants.', price: 55.00, category: 'decor', imageId: 'product-planter-1' },
  { id: '6', slug: 'cozy-wool-throw-blanket', name: 'Cozy Wool Throw Blanket', description: 'Stay warm with this cozy and soft wool throw blanket. Its chunky knit texture adds a layer of warmth and style to any room.', price: 99.00, category: 'textiles', imageId: 'product-throw-1' },
  { id: '7', slug: 'calming-abstract-art-print', name: 'Calming Abstract Art Print', description: 'A beautiful abstract art print featuring a calming palette of blues, greens, and beiges. Printed on high-quality archival paper.', price: 65.00, category: 'decor', imageId: 'product-art-1' },
  { id: '8', slug: 'handwoven-jute-rug', name: 'Handwoven Jute Rug', description: 'Add natural texture to your floors with this handwoven jute rug. Durable and eco-friendly, it\'s perfect for high-traffic areas.', price: 250.00, category: 'textiles', imageId: 'product-rug-1' },
  { id: '9', slug: 'scented-soy-wax-candles', name: 'Scented Soy Wax Candles', description: 'Create a relaxing ambiance with our scented soy wax candles. Available in scents like Lavender & Sage, and Sandalwood & Vanilla.', price: 24.00, category: 'decor', imageId: 'product-candles-1' },
  { id: '10', slug: 'minimalist-wall-clock', name: 'Minimalist Wall Clock', description: 'A sleek and simple wall clock with no numbers, for a true minimalist aesthetic. The hands glide silently.', price: 80.00, category: 'decor', imageId: 'product-clock-1' },
];

export const user = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
};

export const addresses: Address[] = [
  { id: '1', name: 'Home', street: '123 Blossom Lane', city: 'Greenwood', state: 'FL', zip: '34286', isDefault: true },
  { id: '2', name: 'Office', street: '456 Commerce St', city: 'Metropolis', state: 'NY', zip: '10001', isDefault: false },
];

export const orders: Order[] = [
  {
    id: 'ED-12345',
    date: '2023-10-26',
    status: 'Delivered',
    total: 104.99,
    items: [
      { productId: '2', quantity: 1, price: 29.99 },
      { productId: '3', quantity: 1, price: 75.00 },
    ],
    shippingAddress: addresses[0],
  },
  {
    id: 'ED-12346',
    date: '2024-01-15',
    status: 'Shipped',
    total: 185.00,
    items: [
      { productId: '4', quantity: 1, price: 120.00 },
      { productId: '7', quantity: 1, price: 65.00 },
    ],
    shippingAddress: addresses[0],
  },
];
