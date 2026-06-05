export interface Product {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  priceFrom: boolean;
  priceLabel?: string;
  category: string;
  icon: string;
  image?: string;
  inStock: boolean;
  specs?: { label: string; value: string }[];
  tags?: string[];
}
