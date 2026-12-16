
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Minimalist' | 'Artistic' | 'Gaming' | 'Colors';
  description: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
  customDesign?: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
}