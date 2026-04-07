export const categories = [
  {
    id: 1,
    title: 'Laptops',
    description: 'Gaming, ultrabook, and workstation laptops.',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Chargers & Power',
    description: 'Original laptop chargers and power accessories.',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'RAM & Storage',
    description: 'High-speed RAM, SSDs, and hard drives.',
    image:
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Motherboards',
    description: 'Latest Intel and AMD compatible boards.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
];

export const products = [
  {
    id: 'p1',
    title: 'ApexBook Pro 15',
    price: 1299,
    rating: 4.8,
    popularity: 98,
    category: 'Laptops',
    badge: 'Best Seller',
    description:
      '15-inch performance laptop with Intel Core i7, 16GB RAM, and 1TB NVMe SSD for creators and power users.',
    images: [
      'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p2',
    title: 'VoltCharge 120W USB-C Charger',
    price: 89,
    rating: 4.6,
    popularity: 88,
    category: 'Chargers & Power',
    badge: 'Trending',
    description: 'Compact GaN fast charger with dual USB-C outputs for laptops, tablets, and phones.',
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p3',
    title: 'HyperRAM DDR5 32GB Kit',
    price: 179,
    rating: 4.7,
    popularity: 86,
    category: 'RAM & Storage',
    badge: 'New',
    description: '32GB (2x16GB) DDR5 desktop memory kit tuned for high-frequency performance and stability.',
    images: [
      'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1591799265444-d66432b91588?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p4',
    title: 'Titan NVMe SSD 2TB',
    price: 229,
    rating: 4.7,
    popularity: 91,
    category: 'RAM & Storage',
    badge: 'Hot',
    description: 'PCIe Gen4 NVMe SSD delivering ultra-fast boot times, game loads, and file transfers.',
    images: [
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p5',
    title: 'IronBoard X670 Motherboard',
    price: 349,
    rating: 4.5,
    popularity: 82,
    category: 'Motherboards',
    badge: 'Limited',
    description: 'ATX motherboard with PCIe 5.0, DDR5 support, Wi-Fi 6E, and advanced thermal design.',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1587202372593-49330a15584d?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p6',
    title: 'NexGen Gaming Laptop 17',
    price: 1899,
    rating: 4.7,
    popularity: 93,
    category: 'Laptops',
    badge: 'Editor Pick',
    description: '17-inch gaming laptop with RTX graphics, 240Hz display, and advanced cooling architecture.',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p7',
    title: 'Quantum HDD 4TB',
    price: 119,
    rating: 4.4,
    popularity: 78,
    category: 'RAM & Storage',
    badge: 'Popular',
    description: 'Reliable 3.5-inch hard drive optimized for mass storage, backups, and NAS usage.',
    images: [
      'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'p8',
    title: 'ChargeCore 90W Laptop Adapter',
    price: 59,
    rating: 4.5,
    popularity: 81,
    category: 'Chargers & Power',
    badge: 'Recommended',
    description: 'Universal 90W adapter with interchangeable tips for multiple laptop brands.',
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80',
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Mason Patel',
    role: 'IT Administrator',
    quote:
      'Shopping Mania is now my go-to for laptop upgrades. Fast delivery and authentic hardware every time.',
  },
  {
    id: 2,
    name: 'Sophia Khan',
    role: 'Game Developer',
    quote:
      'I bought RAM, SSD, and a new motherboard from here. Smooth experience and excellent product quality.',
  },
  {
    id: 3,
    name: 'Ethan Brooks',
    role: 'Computer Repair Specialist',
    quote:
      'Great selection of chargers and components. Easy to browse and quickly find exactly what clients need.',
  },
];

