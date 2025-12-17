import { Injectable, signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  wishlist = signal<Product[]>([]);

  constructor() {
    this.loadWishlistFromStorage();
    // Clean up any duplicates that might exist
    const cleanedWishlist = this.removeDuplicates(this.wishlist());
    if (cleanedWishlist.length !== this.wishlist().length) {
      this.wishlist.set(cleanedWishlist);
      this.saveWishlistToStorage();
    }
  }

  private loadWishlistFromStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      const stored = localStorage.getItem('wishlist');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Remove duplicates from stored data
        const cleanedWishlist = this.removeDuplicates(parsed);
        this.wishlist.set(cleanedWishlist);
      }
    } catch (e) {
      console.error('Error loading wishlist from storage:', e);
      this.wishlist.set([]);
    }
  }

  private removeDuplicates(items: any[]): Product[] {
    if (!Array.isArray(items)) {
      return [];
    }
    const seen = new Map<number, Product>();
    items.forEach((item) => {
      if (item && item.id) {
        if (!seen.has(item.id)) {
          seen.set(item.id, item);
        }
      }
    });
    return Array.from(seen.values());
  }

  private saveWishlistToStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      localStorage.setItem('wishlist', JSON.stringify(this.wishlist()));
    } catch (e) {
      console.error('Error saving wishlist to storage:', e);
    }
  }

  addToWishlist(product: Product) {
    if (!this.isInWishlist(product.id)) {
      this.wishlist.set([...this.wishlist(), product]);
      this.saveWishlistToStorage();
    }
  }

  removeFromWishlist(id: number) {
    this.wishlist.set(this.wishlist().filter((p) => p.id !== id));
    this.saveWishlistToStorage();
  }

  isInWishlist(id: number): boolean {
    return this.wishlist().some((p) => p.id === id);
  }

  toggleWishlist(product: Product) {
    if (this.isInWishlist(product.id)) {
      this.removeFromWishlist(product.id);
    } else {
      this.addToWishlist(product);
    }
  }
}

