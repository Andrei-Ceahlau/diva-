export interface Product {
  id: number;
  name: string;
  category: 'nunta' | 'botez' | 'aniversare' | 'corporate' | 'cutii de flori' | 'buchete de zi' | 'iarna';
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
