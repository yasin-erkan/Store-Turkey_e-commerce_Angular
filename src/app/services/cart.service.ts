import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/products.model';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cart = signal<CartItem[]>([]);

  constructor() {
    this.loadCartFromStorage();
    // Initialize empty cart if no data in storage
    if (this.cart().length === 0) {
      this.saveCartToStorage();
    }
  }

  private loadCartFromStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      const stored = localStorage.getItem('cart');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Ensure all items have quantity and remove duplicates
        const cleanedCart = this.removeDuplicates(parsed);
        this.cart.set(cleanedCart);
      }
    } catch (e) {
      console.error('Error loading cart from storage:', e);
      this.cart.set([]);
    }
  }

  private removeDuplicates(items: any[]): CartItem[] {
    if (!Array.isArray(items)) {
      return [];
    }
    const seen = new Map<number, CartItem>();
    items.forEach((item) => {
      if (item && item.id) {
        if (seen.has(item.id)) {
          // Merge duplicates by increasing quantity
          const existing = seen.get(item.id)!;
          existing.quantity = (existing.quantity || 1) + (item.quantity || 1);
        } else {
          // Add new item with quantity
          seen.set(item.id, {
            ...item,
            quantity: item.quantity || 1,
          });
        }
      }
    });
    return Array.from(seen.values());
  }

  private saveCartToStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      localStorage.setItem('cart', JSON.stringify(this.cart()));
    } catch (e) {
      console.error('Error saving cart to storage:', e);
    }
  }

  totalPrice = computed(() => {
    return this.cart()
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  });

  totalItems = computed(() => {
    return this.cart().reduce((total, item) => total + item.quantity, 0);
  });

  addToCart(product: Product) {
    const currentCart = [...this.cart()];
    const existingItemIndex = currentCart.findIndex((item) => item.id === product.id);

    if (existingItemIndex !== -1) {
      // Increase quantity if item exists
      const existingItem = currentCart[existingItemIndex];
      currentCart[existingItemIndex] = {
        ...existingItem,
        quantity: (existingItem.quantity || 1) + 1,
      };
      this.cart.set(currentCart);
    } else {
      // Add new item if it doesn't exist
      const newItem: CartItem = {
        ...product,
        quantity: 1,
      };
      this.cart.set([...currentCart, newItem]);
    }
    this.saveCartToStorage();
  }

  removeFromCart(id: number) {
    this.cart.set(this.cart().filter((p) => p.id !== id));
    this.saveCartToStorage();
  }

  updateQuantity(id: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(id);
      return;
    }
    this.cart.set(
      this.cart().map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
    this.saveCartToStorage();
  }

  clearCart() {
    this.cart.set([]);
    this.saveCartToStorage();
  }
}
