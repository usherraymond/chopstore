import { api } from './api';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export async function getProducts(): Promise<Product[]> {
  return api<Product[]>('/products');
}

export async function getProductById(id: number): Promise<Product> {
  return api<Product>(`/products/${id}`);
}

export async function createProduct(data: Omit<Product, 'id'>): Promise<Product> {
  return api<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateProduct(id: number, data: Partial<Product>): Promise<Product> {
  return api<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteProduct(id: number): Promise<void> {
  return api<void>(`/products/${id}`, { method: 'DELETE' });
}
