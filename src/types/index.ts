export interface Product {
  id: number;
  name: string;
  category: 'nunta' | 'botez' | 'aniversare' | 'corporate' | 'cutii de flori' | 'buchete de zi' | 'iarna' | 'paste' | 'final de scoala' | 'back to school';
  image: string;
}
export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  items: OrderItem[];
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    message: string;
  };
  total: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  extraImages?: { src: string; alt: string; caption?: string }[];
}
