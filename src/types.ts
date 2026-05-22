export interface Product {
  id: string;
  name: string;
  description: string;
  category: string; // 'kids' | 'teens' | 'adults' | 'elderly' | 'bouquets' | 'plushies' | 'keychains' | 'decor' | 'wearables' | 'customized'
  tagline: string;
  price: number; // in INR
  rating: number;
  reviewsCount: number;
  image: string;
  estimatedDeliveryDays: number;
  handmadeStory: string;
  difficultyScale: 'Easy' | 'Intermediate' | 'Complex';
  materials: string[];
  dimensions: string;
  careInstructions: string;
  occasions: string[];
  relationships: string[];
  ages: string[];
  colors: string[];
  customizable: boolean;
}

export interface CustomGiftConfig {
  productId: string;
  primaryColor: string;
  accentColor: string;
  embroideryName: string;
  specialNote: string;
  addGiftWrap: boolean;
  boxStyle: string; // 'Kraft Cozy Box' | 'Blush Satin Bow' | 'Sage Linen Wrap'
}

export interface QuizInput {
  ageGroup: string; // 'kids' | 'teens' | 'adults' | 'elderly'
  occasion: string; // 'birthday' | 'anniversary' | 'wedding' | 'baby_shower' | 'valentines' | 'festival' | 'farewell' | 'friendship_day' | 'any'
  budget: number; // in INR
  relationship: string; // 'friend' | 'girlfriend' | 'boyfriend' | 'parents' | 'grandparents' | 'colleague' | 'spouse' | 'other'
  aesthetic: string; // 'cottagecore' | 'korean_minimalist' | 'kawaii' | 'vintage' | 'pastel_sweet'
  colors: string[];
  giftType: string; // 'bouquet' | 'plushie' | 'keychain' | 'decor' | 'wearable' | 'any'
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  estimatedCost: number;
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  whyItFits: string;
  diyTips: string;
  aestheticTag: string;
}

export interface Order {
  id: string;
  productName: string;
  productImage: string;
  price: number;
  date: string;
  status: 'Received' | 'Designing' | 'Crocheting' | 'Quality Check' | 'Shipped' | 'Delivered';
  trackingNumber: string;
  customization?: {
    primaryColor: string;
    accentColor: string;
    embroideryName: string;
    specialNote: string;
  };
}

export interface InspirationPhoto {
  id: string;
  url: string;
  title: string;
  category: string;
  likes: number;
  saved: boolean;
  creator: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface UserAccount {
  wishlist: string[]; // product IDs
  savedRecommendations: {
    id: string;
    timestamp: string;
    query: QuizInput;
    recommendations: AIRecommendation[];
  }[];
  recentViews: string[]; // product IDs
  orders: Order[];
}
