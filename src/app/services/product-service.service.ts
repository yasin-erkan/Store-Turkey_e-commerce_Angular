import { Injectable, signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class ProductServiceService {
  products = signal<Product[]>([]);
  allProducts = signal<Product[]>([]);
  product = signal<Product | null>(null);
  isLoading = signal(false);
  categories = signal<string[]>([]);
  selectedCategory = signal<string | null>(null);

  constructor() {}

  async getAllProducts(): Promise<void> {
    this.isLoading.set(true);
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data: any[] = await response.json();

      const mappedProducts: Product[] = data.map((item) => ({
        id: item.id,
        title: item.title,
        image: item.image,
        price: item.price,
        stock: Math.floor(Math.random() * 200) + 1,
      }));

      this.products.set(mappedProducts);
      this.allProducts.set(mappedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      this.isLoading.set(false);
    }
  }
  async getProductById(id: number): Promise<void> {
    this.isLoading.set(true);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data: any = await response.json();

      const mappedProduct: Product = {
        id: data.id,
        title: data.title,
        image: data.image,
        price: data.price,
        stock: Math.floor(Math.random() * 200) + 1,
      };

      this.product.set(mappedProduct);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      this.isLoading.set(false);
    }
  }
  async getAllCategories(): Promise<void> {
    try {
      const response = await fetch('https://fakestoreapi.com/products/categories');
      const data: string[] = await response.json();
      this.categories.set(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }

  async getProductsByCategory(category: string): Promise<void> {
    this.isLoading.set(true);
    this.selectedCategory.set(category);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
      const data: any[] = await response.json();

      const mappedProducts: Product[] = data.map((item) => ({
        id: item.id,
        title: item.title,
        image: item.image,
        price: item.price,
        stock: Math.floor(Math.random() * 200) + 1,
      }));

      this.products.set(mappedProducts);
    } catch (error) {
      console.error('Error fetching products by category:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  resetCategory(): void {
    this.selectedCategory.set(null);
    this.products.set(this.allProducts());
  }

  searchProducts(query: string): void {
    if (!query.trim()) {
      this.products.set(this.allProducts());
      return;
    }

    const searched = this.allProducts().filter((product) =>
      product.title.toLowerCase().includes(query.toLowerCase())
    );
    this.products.set(searched);
  }

  sortProducts(sortBy: string): void {
    const currentProducts = [...this.products()];

    switch (sortBy) {
      case 'price-low':
        currentProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        currentProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        currentProducts.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        currentProducts.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'popularity':
        currentProducts.sort((a, b) => b.id - a.id);
        break;
      default:
        return;
    }

    this.products.set(currentProducts);
  }
}
