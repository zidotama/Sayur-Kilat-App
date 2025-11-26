import type { Product } from "@shared/schema";

const API_BASE = "";

export const api = {
  products: {
    getAll: async (params?: { category?: string; search?: string }): Promise<Product[]> => {
      const queryParams = new URLSearchParams();
      if (params?.category && params.category !== 'Semua') {
        queryParams.append('category', params.category);
      }
      if (params?.search) {
        queryParams.append('search', params.search);
      }
      
      const url = `/api/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    },
    
    getById: async (id: string): Promise<Product> => {
      const response = await fetch(`/api/products/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch product');
      }
      return response.json();
    },
  },
};
