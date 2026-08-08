// Foundry — product catalog
// Each product has a catalog "No." (its index in the collection), which is a real
// organizing device: it's how the store's own inventory is referenced throughout the site.

const PRODUCTS = [
  {
    id: 1,
    no: "001",
    name: "Kiln Mug, Ash",
    category: "Ceramics",
    price: 28,
    featured: true,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=1200&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1200&q=80"
    ],
    description: "Wheel-thrown stoneware mug finished in a matte ash glaze. Each piece carries small variations from the kiln — no two are exactly alike.",
    details: ["Stoneware, matte glaze", "12 oz capacity", "Dishwasher and microwave safe", "Made in small batches"]
  },
  {
    id: 2,
    no: "002",
    name: "Arc Floor Lamp",
    category: "Lighting",
    price: 340,
    featured: true,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80",
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1200&q=80"
    ],
    description: "A brushed-steel arc lamp that casts a wide, even pool of light. Weighted marble base keeps it planted through the widest reach.",
    details: ["Brushed steel + marble base", "78\" reach", "Dimmable LED compatible", "In-line foot switch"]
  },
  {
    id: 3,
    no: "003",
    name: "Ridge Oak Chair",
    category: "Furniture",
    price: 480,
    featured: true,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=1200&q=80",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=1200&q=80"
    ],
    description: "Solid white oak dining chair, steam-bent back rail, hand-rubbed oil finish. Built to be reupholstered, not replaced.",
    details: ["Solid white oak", "Oil finish", "Weight limit 300 lb", "Assembly required"]
  },
  {
    id: 4,
    no: "004",
    name: "Linen Throw, Clay",
    category: "Textiles",
    price: 64,
    featured: false,
    image: "https://images.unsplash.com/photo-1580301762395-83f8f0e0b3ac?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1580301762395-83f8f0e0b3ac?w=1200&q=80"],
    description: "Heavyweight stonewashed linen, softened over repeated washes. Loose weave breathes in every season.",
    details: ["100% linen", "50\" x 70\"", "Machine washable cold", "Made in Portugal"]
  },
  {
    id: 5,
    no: "005",
    name: "Basin Pour-Over Set",
    category: "Ceramics",
    price: 52,
    featured: false,
    image: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=1200&q=80"],
    description: "Ceramic pour-over dripper and carafe set, sized for two cups. Ribbed interior for even extraction.",
    details: ["Stoneware", "Fits standard filters", "Carafe: 20 oz", "Dripper + carafe included"]
  },
  {
    id: 6,
    no: "006",
    name: "Wick Table Lamp",
    category: "Lighting",
    price: 165,
    featured: false,
    image: "https://images.unsplash.com/photo-1543198126-42aacd8b0d0c?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1543198126-42aacd8b0d0c?w=1200&q=80"],
    description: "Turned ash wood base with a hand-sewn linen shade. Warm, low light for a reading corner.",
    details: ["Ash wood + linen shade", "14\" tall", "Uses standard E26 bulb", "3-way switch"]
  },
  {
    id: 7,
    no: "007",
    name: "Bend Console Table",
    category: "Furniture",
    price: 610,
    featured: false,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80"],
    description: "Walnut console with a single gently curved leg pair, cut from one board for grain continuity.",
    details: ["Solid walnut", "48\"W x 14\"D x 30\"H", "Oil finish", "Two hidden drawers"]
  },
  {
    id: 8,
    no: "008",
    name: "Wool Floor Cushion",
    category: "Textiles",
    price: 88,
    featured: false,
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80"],
    description: "Dense wool-blend floor cushion, boxed construction holds its shape on hard floors and low seating.",
    details: ["Wool/cotton blend", "24\" diameter", "Removable cover", "Spot clean"]
  },
  {
    id: 9,
    no: "009",
    name: "Slate Serving Board",
    category: "Kitchen",
    price: 46,
    featured: true,
    image: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=1200&q=80"],
    description: "End-grain walnut board with a routed slate inlay for chalk labeling at the table.",
    details: ["Walnut + slate", "16\" x 10\"", "Hand wash, oil monthly", "Includes chalk"]
  },
  {
    id: 10,
    no: "010",
    name: "Cane Storage Basket",
    category: "Kitchen",
    price: 58,
    featured: false,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&q=80"],
    description: "Hand-woven cane basket with leather handles, sized for pantry or entryway storage.",
    details: ["Woven cane, leather trim", "14\" x 10\" x 9\"", "Spot clean only", "Fair-trade cooperative made"]
  },
  {
    id: 11,
    no: "011",
    name: "Fold Task Chair",
    category: "Furniture",
    price: 295,
    featured: false,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1200&q=80"],
    description: "Steel-frame task chair with a molded seat pad. Casters rated for hardwood and low-pile rug.",
    details: ["Powder-coated steel", "Molded foam seat", "Adjustable height", "Assembly required"]
  },
  {
    id: 12,
    no: "012",
    name: "Grove Pendant Light",
    category: "Lighting",
    price: 210,
    featured: false,
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1200&q=80"],
    description: "Hand-blown amber glass pendant, ribbed surface diffuses light into a soft, warm glow.",
    details: ["Hand-blown glass", "8\" diameter shade", "Adjustable cord: 6 ft", "Hardwire or plug-in kit"]
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))].sort();

function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}