export interface Order {
  id: string;
  productId: string;
  productName: string;
  productIcon: string;
  price: number;
  status: 'pending' | 'confirmed' | 'done';
  createdAt: string;
}

export interface CreateOrderPayload {
  shopId: string;
  productId: string;
}
