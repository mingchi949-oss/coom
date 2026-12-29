export const CATEGORIES = [
  {
    id: 'all',
    name: 'All Products',
    icon: 'LayoutGrid',
    subcategories: [],
  },
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'Cpu',
    subcategories: [
      { id: 'audio-headphones', name: 'Audio & Headphones' },
      { id: 'laptops-tablets', name: 'Laptops & Tablets' },
      { id: 'wearables', name: 'Smartwatches & Wearables' },
      { id: 'cameras', name: 'Cameras & Optics' },
    ],
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: 'Shirt',
    subcategories: [
      { id: 'outerwear', name: 'Outerwear & Apparel' },
      { id: 'footwear', name: 'Sneakers & Footwear' },
      { id: 'bags-accessories', name: 'Bags & Accessories' },
    ],
  },
  {
    id: 'home-living',
    name: 'Home & Living',
    icon: 'Sofa',
    subcategories: [
      { id: 'lighting-decor', name: 'Lighting & Decor' },
      { id: 'kitchen-coffee', name: 'Kitchen & Coffee' },
      { id: 'workspace', name: 'Furniture & Workspace' },
    ],
  },
  {
    id: 'beauty-care',
    name: 'Beauty & Personal Care',
    icon: 'Sparkles',
    subcategories: [
      { id: 'skincare', name: 'Skincare & Serums' },
      { id: 'grooming', name: 'Grooming & Haircare' },
      { id: 'fragrance', name: 'Fragrance' },
    ],
  },
  {
    id: 'sports-outdoors',
    name: 'Sports & Outdoors',
    icon: 'Dumbbell',
    subcategories: [
      { id: 'fitness', name: 'Running & Fitness' },
      { id: 'camping', name: 'Camping & Hiking' },
      { id: 'cycling', name: 'Cycling & Gear' },
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: 'Gamepad2',
    subcategories: [
      { id: 'peripherals', name: 'Peripherals & Keyboards' },
      { id: 'consoles', name: 'Consoles & Controllers' },
      { id: 'gaming-audio', name: 'Gaming Audio & Chairs' },
    ],
  },
  {
    id: 'books-stationery',
    name: 'Books & Stationery',
    icon: 'BookOpen',
    subcategories: [
      { id: 'design-books', name: 'Design & Tech Books' },
      { id: 'notebooks', name: 'Notebooks & Planners' },
      { id: 'desk-tools', name: 'Desk Pens & Tools' },
    ],
  },
];
