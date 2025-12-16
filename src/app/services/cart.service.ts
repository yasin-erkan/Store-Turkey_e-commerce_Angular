import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cart = signal<Product[]>([
    {
      id: 4,
      title: 'Mens Casual Slim Fit',
      image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png',
      price: 15.99,
      stock: 200,
    },
    {
      id: 5,
      title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
      image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png',
      price: 695,
      stock: 10,
    },
    {
      id: 6,
      title: 'Solid Gold Petite Micropave',
      image: 'https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png',
      price: 168,
      stock: 25,
    },
  ]);

  totalPrice = computed(() => {
    return this.cart()
      .reduce((total, item) => total + item.price, 0)
      .toFixed(2);
  });

  addToCart(product: Product) {
    this.cart.set([...this.cart(), product]);
  }
  removeFromCart(id: number) {
    this.cart.set(this.cart().filter((p) => p.id !== id));
  }
  constructor() {}
}
