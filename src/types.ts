export type CategoryType = 'all' | 'latest' | 'bestseller' | 'special_offer' | 'foldable' | 'flagship';

export interface PhoneSpec {
  ram: string;
  storage: string;
  camera: string;
  battery: string;
  processor: string;
  display: string;
  material: string;
  charging: string;
  weight?: string;
  waterResistance?: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  code: string;
}

export interface StorageOption {
  size: string;
  price: number;
}

export interface Phone {
  id: string;
  name: string;
  brand: string;
  subtitle: string;
  category: CategoryType[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isSpecialOffer?: boolean;
  is24kGoldEdition?: boolean;
  image: string;
  secondaryImages?: string[];
  badgeText?: string;
  specs: PhoneSpec;
  colors: ColorOption[];
  storageOptions: StorageOption[];
  description: string;
  whatsappMessage: string;
}

export interface CartItem {
  id: string;
  phone: Phone;
  selectedColor: ColorOption;
  selectedStorage: StorageOption;
  quantity: number;
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'AED';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier from USD
}

export interface Review {
  id: string;
  author: string;
  location: string;
  phoneModel: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  avatar: string;
}
