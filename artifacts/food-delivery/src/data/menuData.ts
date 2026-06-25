export type Category = "Breakfast" | "Lunch" | "Dinner";

export interface MenuItem {
  id: number;
  name: string;
  category: Category;
  price: number;
  description: string;
  emoji: string;
  rating: number;
  prepTime: string;
  isVeg: boolean;
  popular?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Poha",
    category: "Breakfast",
    price: 80,
    description: "Light and fluffy flattened rice dish tempered with mustard seeds, curry leaves, turmeric, and topped with sev and fresh coriander.",
    emoji: "🍚",
    rating: 4.5,
    prepTime: "15 min",
    isVeg: true,
    popular: true,
  },
  {
    id: 2,
    name: "Idli",
    category: "Breakfast",
    price: 70,
    description: "Soft, steamed rice cakes served with tangy sambar and a trio of chutneys — coconut, tomato, and mint.",
    emoji: "🫓",
    rating: 4.7,
    prepTime: "20 min",
    isVeg: true,
    popular: true,
  },
  {
    id: 3,
    name: "Dosa",
    category: "Breakfast",
    price: 120,
    description: "Crispy, golden crepe made from fermented rice and lentil batter, served with potato masala, sambar, and coconut chutney.",
    emoji: "🫔",
    rating: 4.8,
    prepTime: "20 min",
    isVeg: true,
    popular: true,
  },
  {
    id: 4,
    name: "Daal Baati",
    category: "Lunch",
    price: 220,
    description: "Traditional Rajasthani hard wheat rolls baked over charcoal, served with rich five-lentil daal and a drizzle of pure ghee.",
    emoji: "🫕",
    rating: 4.6,
    prepTime: "35 min",
    isVeg: true,
  },
  {
    id: 5,
    name: "Paneer Butter Masala",
    category: "Lunch",
    price: 260,
    description: "Cubes of fresh cottage cheese in a rich, creamy tomato-cashew gravy, aromatic with butter, cream, and Indian spices.",
    emoji: "🍛",
    rating: 4.9,
    prepTime: "25 min",
    isVeg: true,
    popular: true,
  },
  {
    id: 6,
    name: "Bhindi",
    category: "Lunch",
    price: 160,
    description: "Tender okra stir-fried with onions, tomatoes, cumin, and a medley of spices. Dry, flavorful, and pairs beautifully with rotis.",
    emoji: "🥬",
    rating: 4.3,
    prepTime: "20 min",
    isVeg: true,
  },
  {
    id: 7,
    name: "Biryani",
    category: "Dinner",
    price: 320,
    description: "Fragrant long-grain basmati rice layered with slow-cooked spiced vegetables, saffron milk, caramelized onions, and fresh mint.",
    emoji: "🍲",
    rating: 4.9,
    prepTime: "40 min",
    isVeg: true,
    popular: true,
  },
];

export const categories: Category[] = ["Breakfast", "Lunch", "Dinner"];

export const LOCATIONS = [
  "Mumbai, Maharashtra",
  "Delhi, NCR",
  "Bengaluru, Karnataka",
  "Pune, Maharashtra",
  "Hyderabad, Telangana",
  "Chennai, Tamil Nadu",
  "Kolkata, West Bengal",
  "Ahmedabad, Gujarat",
  "Jaipur, Rajasthan",
  "Indore, Madhya Pradesh",
];
