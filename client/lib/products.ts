export interface Product {
  id: string;
  name: string;
  category: "drinks" | "chips" | "candy";
  price: number;
  image: string;
  description: string;
  details: string;
}

export const products: Product[] = [
  {
    id: "dr-pepper-1",
    name: "Dr Pepper",
    category: "drinks",
    price: 2.00,
    image: "https://images.unsplash.com/photo-1554866585-ac2cc34c5e72?w=400&h=400&fit=crop",
    description: "Classic Dr Pepper soda, refreshing and iconic",
    details: "Ice-cold Dr Pepper, perfect for any time of day. A classic soda with a unique blend of flavors that students love.",
  },
  {
    id: "monster-1",
    name: "Monster Energy",
    category: "drinks",
    price: 4.00,
    image: "https://images.unsplash.com/photo-1608189397537-f75cfc4c5d18?w=400&h=400&fit=crop",
    description: "Monster Energy drink, packed with power",
    details: "Stay energized with Monster Energy. The perfect boost for students during long study sessions or sports.",
  },
  {
    id: "hot-cheetos-1",
    name: "Hot Cheetos",
    category: "chips",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1599599810694-a5e5d9b1b6e2?w=400&h=400&fit=crop",
    description: "Spicy Hot Cheetos, crunchy and flavorful",
    details: "Fiery hot and deliciously crunchy. Hot Cheetos are a school favorite - crispy snacks with intense flavor.",
  },
  {
    id: "lays-1",
    name: "Lay's Classic",
    category: "chips",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1585518419759-66c35e3e7fef?w=400&h=400&fit=crop",
    description: "Classic Lay's chips, timeless favorite",
    details: "The original classic chips. Light, crispy, and perfectly salted. A school staple.",
  },
  {
    id: "doritos-1",
    name: "Doritos Cool Ranch",
    category: "chips",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1599599810779-f8e1fcd0a0f5?w=400&h=400&fit=crop",
    description: "Cool Ranch Doritos, bold and tangy",
    details: "Bold ranch flavor with a satisfying crunch. Doritos Cool Ranch delivers flavor in every bite.",
  },
  {
    id: "cheetos-1",
    name: "Cheetos Puffs",
    category: "chips",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1588319351887-3c3f1f1c0c0f?w=400&h=400&fit=crop",
    description: "Light and airy Cheetos puffs",
    details: "Melt-in-your-mouth Cheetos Puffs. The lighter alternative to crunchy chips.",
  },
  {
    id: "skittles-1",
    name: "Skittles",
    category: "candy",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1599599810989-abc9d9e58d3e?w=400&h=400&fit=crop",
    description: "Rainbow Skittles, taste the rainbow",
    details: "Colorful fruit flavored candies. Skittles bring a burst of rainbow flavor to your day.",
  },
  {
    id: "m&m-1",
    name: "M&M's Chocolate",
    category: "candy",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1599599811041-8d0f7bc5cefd?w=400&h=400&fit=crop",
    description: "Colorful M&M's with chocolate center",
    details: "Crunchy candy shells with smooth chocolate. M&M's are a timeless favorite.",
  },
  {
    id: "gummy-bears-1",
    name: "Gummy Bears",
    category: "candy",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1599599810042-8d0f7bc5c000?w=400&h=400&fit=crop",
    description: "Fruity gummy bears, chewy sweetness",
    details: "Chewy fruit flavored gummy bears. A popular candy choice with a variety of flavors.",
  },
  {
    id: "tootsie-rolls-1",
    name: "Tootsie Rolls",
    category: "candy",
    price: 1.00,
    image: "https://images.unsplash.com/photo-1599599811043-8d0f7bc5c001?w=400&h=400&fit=crop",
    description: "Chewy Tootsie Rolls, chocolate flavor",
    details: "Classic chewy chocolate candies. Tootsie Rolls have been a favorite for generations.",
  },
];
