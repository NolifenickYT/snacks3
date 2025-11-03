import * as fs from "fs";
import * as path from "path";
import { hashPassword } from "./password-utils";

const DATA_DIR = path.join(process.cwd(), "data");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  paymentMethod: "online" | "in-person";
  timestamp: string;
}

export interface Product {
  id: string;
  name: string;
  category: "drinks" | "chips" | "candy";
  price: number;
  image: string;
  description: string;
  details: string;
}

export interface StaffCredential {
  username: string;
  passwordHash: string;
  createdAt: string;
  lastLogin?: string;
  passwordChanged?: boolean;
}

const FILES = {
  orders: path.join(DATA_DIR, "orders.json"),
  products: path.join(DATA_DIR, "products.json"),
  staff: path.join(DATA_DIR, "staff.json"),
};

// Default products
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "dr-pepper-1",
    name: "Dr Pepper",
    category: "drinks",
    price: 2.0,
    image:
      "https://images.unsplash.com/photo-1554866585-ac2cc34c5e72?w=400&h=400&fit=crop",
    description: "Classic Dr Pepper soda, refreshing and iconic",
    details:
      "Ice-cold Dr Pepper, perfect for any time of day. A classic soda with a unique blend of flavors that students love.",
  },
  {
    id: "monster-1",
    name: "Monster Energy",
    category: "drinks",
    price: 4.0,
    image:
      "https://images.unsplash.com/photo-1608189397537-f75cfc4c5d18?w=400&h=400&fit=crop",
    description: "Monster Energy drink, packed with power",
    details:
      "Stay energized with Monster Energy. The perfect boost for students during long study sessions or sports.",
  },
  {
    id: "hot-cheetos-1",
    name: "Hot Cheetos",
    category: "chips",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1599599810694-a5e5d9b1b6e2?w=400&h=400&fit=crop",
    description: "Spicy Hot Cheetos, crunchy and flavorful",
    details:
      "Fiery hot and deliciously crunchy. Hot Cheetos are a school favorite - crispy snacks with intense flavor.",
  },
  {
    id: "lays-1",
    name: "Lay's Classic",
    category: "chips",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1585518419759-66c35e3e7fef?w=400&h=400&fit=crop",
    description: "Classic Lay's chips, timeless favorite",
    details:
      "The original classic chips. Light, crispy, and perfectly salted. A school staple.",
  },
  {
    id: "doritos-1",
    name: "Doritos Cool Ranch",
    category: "chips",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1599599810779-f8e1fcd0a0f5?w=400&h=400&fit=crop",
    description: "Cool Ranch Doritos, bold and tangy",
    details:
      "Bold ranch flavor with a satisfying crunch. Doritos Cool Ranch delivers flavor in every bite.",
  },
  {
    id: "cheetos-1",
    name: "Cheetos Puffs",
    category: "chips",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1588319351887-3c3f1f1c0c0f?w=400&h=400&fit=crop",
    description: "Light and airy Cheetos puffs",
    details:
      "Melt-in-your-mouth Cheetos Puffs. The lighter alternative to crunchy chips.",
  },
  {
    id: "skittles-1",
    name: "Skittles",
    category: "candy",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1599599810989-abc9d9e58d3e?w=400&h=400&fit=crop",
    description: "Rainbow Skittles, taste the rainbow",
    details:
      "Colorful fruit flavored candies. Skittles bring a burst of rainbow flavor to your day.",
  },
  {
    id: "m&m-1",
    name: "M&M's Chocolate",
    category: "candy",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1599599811041-8d0f7bc5cefd?w=400&h=400&fit=crop",
    description: "Colorful M&M's with chocolate center",
    details:
      "Crunchy candy shells with smooth chocolate. M&M's are a timeless favorite.",
  },
  {
    id: "gummy-bears-1",
    name: "Gummy Bears",
    category: "candy",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1599599810042-8d0f7bc5c000?w=400&h=400&fit=crop",
    description: "Fruity gummy bears, chewy sweetness",
    details:
      "Chewy fruit flavored gummy bears. A popular candy choice with a variety of flavors.",
  },
  {
    id: "tootsie-rolls-1",
    name: "Tootsie Rolls",
    category: "candy",
    price: 1.0,
    image:
      "https://images.unsplash.com/photo-1599599811043-8d0f7bc5c001?w=400&h=400&fit=crop",
    description: "Chewy Tootsie Rolls, chocolate flavor",
    details:
      "Classic chewy chocolate candies. Tootsie Rolls have been a favorite for generations.",
  },
];

// Default staff credentials with temporary passwords
const DEFAULT_STAFF: StaffCredential[] = [
  {
    username: "Nicholas",
    passwordHash: hashPassword("ChangeMe123"),
    createdAt: new Date().toISOString(),
    passwordChanged: false,
  },
  {
    username: "Adryin",
    passwordHash: hashPassword("ChangeMe123"),
    createdAt: new Date().toISOString(),
    passwordChanged: false,
  },
  {
    username: "Asher",
    passwordHash: hashPassword("ChangeMe123"),
    createdAt: new Date().toISOString(),
    passwordChanged: false,
  },
];

// Initialize default files if they don't exist
function initializeFiles() {
  if (!fs.existsSync(FILES.orders)) {
    fs.writeFileSync(FILES.orders, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(FILES.products)) {
    fs.writeFileSync(FILES.products, JSON.stringify(DEFAULT_PRODUCTS, null, 2));
  }
  if (!fs.existsSync(FILES.staff)) {
    fs.writeFileSync(FILES.staff, JSON.stringify(DEFAULT_STAFF, null, 2));
  }
}

initializeFiles();

// Orders
export function getOrders(): Order[] {
  try {
    const data = fs.readFileSync(FILES.orders, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function addOrder(order: Order): void {
  const orders = getOrders();
  orders.push(order);
  fs.writeFileSync(FILES.orders, JSON.stringify(orders, null, 2));
}

// Products
export function getProducts(): Product[] {
  try {
    const data = fs.readFileSync(FILES.products, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function setProducts(products: Product[]): void {
  fs.writeFileSync(FILES.products, JSON.stringify(products, null, 2));
}

export function updateProduct(id: string, updates: Partial<Product>): void {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    setProducts(products);
  }
}

// Staff Credentials
export function getStaffCredentials(): StaffCredential[] {
  try {
    const data = fs.readFileSync(FILES.staff, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function setStaffCredentials(credentials: StaffCredential[]): void {
  fs.writeFileSync(FILES.staff, JSON.stringify(credentials, null, 2));
}

export function updateStaffPassword(
  username: string,
  passwordHash: string,
): void {
  const credentials = getStaffCredentials();
  const index = credentials.findIndex((c) => c.username === username);
  if (index !== -1) {
    credentials[index].passwordHash = passwordHash;
    credentials[index].lastLogin = new Date().toISOString();
    setStaffCredentials(credentials);
  }
}

export function markPasswordAsChanged(username: string): void {
  const credentials = getStaffCredentials();
  const index = credentials.findIndex((c) => c.username === username);
  if (index !== -1) {
    credentials[index].passwordChanged = true;
    setStaffCredentials(credentials);
  }
}

export function getStaffByUsername(username: string): StaffCredential | null {
  const credentials = getStaffCredentials();
  return credentials.find((c) => c.username === username) || null;
}
