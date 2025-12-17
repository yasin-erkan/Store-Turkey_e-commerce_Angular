import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [RouterLink, FormsModule],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold mb-8 text-gray-900">Checkout</h2>

        @if(cartService.cart().length === 0) {
        <div class="bg-white rounded-xl shadow-md p-12 text-center">
          <p class="text-gray-600 mb-4">Your cart is empty.</p>
          <a routerLink="/products" class="text-blue-600 hover:underline">Continue Shopping</a>
        </div>
        } @else {
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Order Form -->
          <div class="bg-white rounded-xl shadow-md p-6">
            <h3 class="text-xl font-bold mb-6">Shipping Information</h3>
            <form (ngSubmit)="onSubmit()" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  [(ngModel)]="formData.name"
                  name="name"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  [(ngModel)]="formData.email"
                  name="email"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  [(ngModel)]="formData.address"
                  name="address"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    [(ngModel)]="formData.city"
                    name="city"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                  <input
                    type="text"
                    [(ngModel)]="formData.zip"
                    name="zip"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <select
                  [(ngModel)]="formData.paymentMethod"
                  name="paymentMethod"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="card">Credit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="bank">Bank Transfer</option>
                </select>
              </div>
            </form>
          </div>

          <!-- Order Summary -->
          <div class="bg-white rounded-xl shadow-md p-6 sticky top-4 h-fit">
            <h3 class="text-xl font-bold mb-4">Order Summary</h3>
            <div class="space-y-3 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Items ({{ cartService.totalItems() }})</span>
                <span>{{ '$' + cartService.totalPrice() }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div class="border-t pt-3">
                <div class="flex justify-between text-lg font-bold text-gray-800">
                  <span>Total</span>
                  <span>{{ '$' + cartService.totalPrice() }}</span>
                </div>
              </div>
            </div>
            <button
              (click)="onSubmit()"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Place Order
            </button>
            <a
              routerLink="/cart"
              class="block text-center text-gray-600 hover:text-blue-600 mt-4 transition-colors"
            >
              Back to Cart
            </a>
          </div>
        </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class CheckoutComponent {
  cartService = inject(CartService);
  toastService = inject(ToastService);
  router = inject(Router);

  formData = {
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    paymentMethod: 'card',
  };

  onSubmit() {
    if (!this.formData.name || !this.formData.email || !this.formData.address || !this.formData.city || !this.formData.zip) {
      this.toastService.error('Please fill all fields');
      return;
    }

    // Mock order processing
    this.toastService.success('Order placed successfully!');
    this.cartService.clearCart();
    setTimeout(() => {
      this.router.navigate(['/products']);
    }, 2000);
  }
}

