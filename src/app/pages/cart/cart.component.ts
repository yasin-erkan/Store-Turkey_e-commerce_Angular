import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItemComponent } from './cart-item/cart-item.component';

@Component({
  selector: 'app-cart',
  imports: [CartItemComponent, RouterLink],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-10 md:mb-12">
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 text-gray-900">
            Shopping Cart
          </h2>
          <p class="text-gray-600 text-lg md:text-xl max-w-2xl">
            Review your items before checkout
          </p>
        </div>

        @if(cartService.cart().length === 0) {
        <div class="bg-white rounded-xl shadow-md p-12 text-center">
          <div class="text-6xl mb-4">🛒</div>
          <h3 class="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h3>
          <p class="text-gray-500">Add some products to get started!</p>
        </div>
        } @else {
        <div class="flex flex-col lg:flex-row gap-6">
          <div class="flex-1 space-y-4">
            @for(item of cartService.cart(); track item.id) {
            <app-cart-item [item]="item" />
            }
          </div>

          <div class="lg:w-80">
            <div class="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h3 class="text-xl font-bold mb-4 text-gray-800">Order Summary</h3>
              <div class="space-y-3 mb-6">
                <div class="flex justify-between text-gray-600">
                  <span>Items ({{ cartService.totalItems() }})</span>
                  <span>{{ '$' + cartService.totalPrice() }}</span>
                </div>
                <div class="border-t pt-3">
                  <div class="flex justify-between text-lg font-bold text-gray-800">
                    <span>Total</span>
                    <span>{{ '$' + cartService.totalPrice() }}</span>
                  </div>
                </div>
              </div>
              <a
                routerLink="/checkout"
                class="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors text-center"
              >
                Checkout
              </a>
            </div>
          </div>
        </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class CartComponent {
  cartService = inject(CartService);
}
