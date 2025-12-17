import { Component, inject, input } from '@angular/core';
import { CartService, CartItem } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [],
  template: `
    <div
      class="bg-white shadow-md rounded-xl p-4 md:p-6 flex gap-4 md:gap-6 items-center hover:shadow-lg transition-shadow"
    >
      <img
        [src]="item().image"
        [alt]="item().title"
        class="w-20 h-20 md:w-24 md:h-24 object-contain rounded-lg bg-gray-50 p-2"
      />
      <div class="flex-1 flex flex-col gap-1 min-w-0">
        <span class="text-sm md:text-md font-bold text-gray-800 line-clamp-2">{{
          item().title
        }}</span>
        <span class="text-lg font-semibold text-blue-600">{{ '$' + getTotalPrice() }}</span>
      </div>
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 border border-gray-300 rounded-lg">
          <button
            (click)="cartService.updateQuantity(item().id, item().quantity - 1)"
            class="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
          >
            -
          </button>
          <span class="px-3 py-1 font-semibold">{{ item().quantity }}</span>
          <button
            (click)="cartService.updateQuantity(item().id, item().quantity + 1)"
            class="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
          >
            +
          </button>
        </div>
        <button
          (click)="cartService.removeFromCart(item().id)"
          class="text-red-600 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  `,
  styles: ``,
})
export class CartItemComponent {
  cartService = inject(CartService);
  item = input.required<CartItem>();

  getTotalPrice(): string {
    return (this.item().price * this.item().quantity).toFixed(2);
  }
}
