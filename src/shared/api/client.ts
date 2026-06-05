/**
 * API client — abstraction over data source.
 * Currently uses mock data with simulated delays.
 * Replace internals with Supabase later without touching consumers.
 */
import type { Shop, Product, Order, CreateOrderPayload, Category } from '@shared/types';
import { MOCK_SHOPS } from './mock-shops';
import { MOCK_PRODUCTS } from './mock-products';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const api = {
  async getShop(slug: string): Promise<Shop | null> {
    await delay(300);
    return MOCK_SHOPS.find((s) => s.slug === slug) ?? null;
  },

  async getProducts(shopId: string): Promise<Product[]> {
    await delay(400);
    return MOCK_PRODUCTS.filter((p) => p.shopId === shopId);
  },

  async getProduct(id: string): Promise<Product | null> {
    await delay(200);
    return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
  },

  async getCategories(shopId: string): Promise<Category[]> {
    await delay(100);
    const products = MOCK_PRODUCTS.filter((p) => p.shopId === shopId);
    const catMap = new Map<string, string>();
    for (const p of products) {
      if (!catMap.has(p.category)) {
        catMap.set(p.category, p.icon);
      }
    }
    return Array.from(catMap.entries()).map(([name, icon], i) => ({
      id: `cat-${i}`,
      name,
      icon,
    }));
  },

  async createOrder(payload: CreateOrderPayload): Promise<Order> {
    await delay(800);
    const product = MOCK_PRODUCTS.find((p) => p.id === payload.productId);
    return {
      id: 'order-' + Date.now(),
      productId: payload.productId,
      productName: product?.name ?? 'Товар',
      productIcon: product?.icon ?? '📦',
      price: product?.price ?? 0,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
  },
};
