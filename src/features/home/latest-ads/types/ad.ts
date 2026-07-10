export type AdCondition = "new" | "used";

export type Currency = "IRR" | "USD";

export type SellerType = "company" | "private";

export type AdStatus = "active" | "sold" | "reserved";

export interface Ad {
  id: string;

  slug: string;

  title: string;

  description: string;

  category: string;

  brand: string;

  model: string;

  year: number;

  condition: AdCondition;

  status: AdStatus;

  featured: boolean;

  urgent: boolean;

  verified: boolean;

  province: string;

  city: string;

  location: string;

  price: number;

  currency: Currency;

  workingHours?: number;

  engine?: string;

  power?: number;

  weight?: number;

  serialNumber?: string;

  sellerName: string;

  sellerType: SellerType;

  phone: string;

  whatsapp?: string;

  image: string;

  gallery: string[];

  publishedAt: string;

  createdAt: string;

  updatedAt: string;

  viewCount: number;

  favoriteCount: number;
}