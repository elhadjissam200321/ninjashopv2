export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  brandSlug: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  tags: string[];
  ingredients?: string;
  howToUse?: string;
  featured?: boolean;
  bestseller?: boolean;
  new?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  logo: string;
  coverImage: string;
  description: string;
  descriptionAr: string;
  products: Product[];
  featured: boolean;
}

export interface Celebrity {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  image: string;
  coverImage: string;
  bio: string;
  bioAr: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    snapchat?: string;
  };
  featuredBrands: Brand[];
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  image: string;
  productCount: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  state: string;
  country: string;
  address?: string;
}

export interface Order {
  id: string;
  products: { product: Product; quantity: number }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingAddress: User;
  createdAt: string;
}
