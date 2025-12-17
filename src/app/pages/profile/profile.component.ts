import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';

interface Order {
  id: number;
  date: string;
  total: number;
  items: number;
  status: 'completed' | 'pending' | 'cancelled';
}

@Component({
  selector: 'app-profile',
  imports: [RouterLink, FormsModule],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-10">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-3">My Profile</h1>
          <p class="text-gray-600 text-lg">Manage your account and view your orders</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <!-- Profile Info Card -->
          <div class="md:col-span-1">
            <div class="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <div class="text-center mb-6">
                <div
                  class="w-24 h-24 mx-auto bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center mb-4"
                >
                  <span class="text-white font-bold text-3xl">{{ userInitials() }}</span>
                </div>
                <h2 class="text-xl font-bold text-gray-900">{{ user.name }}</h2>
                <p class="text-gray-600">{{ user.email }}</p>
              </div>

              <div class="space-y-4 border-t pt-4">
                <div class="flex justify-between items-center">
                  <span class="text-gray-600">Total Orders</span>
                  <span class="font-semibold text-gray-900">{{ orders().length }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-gray-600">Cart Items</span>
                  <span class="font-semibold text-gray-900">{{ cartService.totalItems() }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-gray-600">Wishlist</span>
                  <span class="font-semibold text-gray-900">{{
                    wishlistService.wishlist().length
                  }}</span>
                </div>
              </div>

              <button
                class="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                (click)="logout()"
              >
                Logout
              </button>
            </div>
          </div>

          <!-- Main Content -->
          <div class="md:col-span-2 space-y-6">
            <!-- Account Information -->
            <div class="bg-white rounded-xl shadow-md p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-4">Account Information</h3>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    [(ngModel)]="user.name"
                    name="name"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    [(ngModel)]="user.email"
                    name="email"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    [(ngModel)]="user.phone"
                    name="phone"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <textarea
                    [(ngModel)]="user.address"
                    name="address"
                    rows="3"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                <button
                  class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                  (click)="saveProfile()"
                >
                  Save Changes
                </button>
              </div>
            </div>

            <!-- Order History -->
            <div class="bg-white rounded-xl shadow-md p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-4">Order History</h3>
              @if(orders().length === 0) {
              <div class="text-center py-8">
                <p class="text-gray-600">No orders yet</p>
                <a routerLink="/products" class="text-blue-600 hover:underline mt-2 inline-block">
                  Start Shopping
                </a>
              </div>
              } @else {
              <div class="space-y-4">
                @for(order of orders(); track order.id) {
                <div
                  class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div
                    class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                  >
                    <div>
                      <p class="font-semibold text-gray-900">Order #{{ order.id }}</p>
                      <p class="text-sm text-gray-600">{{ order.date }}</p>
                      <p class="text-sm text-gray-600">
                        {{ order.items }} item{{ order.items !== 1 ? 's' : '' }}
                      </p>
                    </div>
                    <div class="flex items-center gap-4">
                      <div class="text-right">
                        <p class="font-bold text-gray-900">{{ '$' + order.total.toFixed(2) }}</p>
                        <span
                          class="text-xs px-2 py-1 rounded-full"
                          [class]="
                            order.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : order.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          "
                        >
                          {{ order.status }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                }
              </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProfileComponent {
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);

  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, New York, NY 10001',
  };

  orders = signal<Order[]>([
    {
      id: 1001,
      date: '2024-01-15',
      total: 125.99,
      items: 3,
      status: 'completed',
    },
    {
      id: 1002,
      date: '2024-01-20',
      total: 89.5,
      items: 2,
      status: 'completed',
    },
    {
      id: 1003,
      date: '2024-01-25',
      total: 45.0,
      items: 1,
      status: 'pending',
    },
  ]);

  userInitials(): string {
    const names = this.user.name.split(' ');
    return names
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  saveProfile() {
    // Mock save - in real app, this would call an API
    alert('Profile saved successfully!');
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      // Clear localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        // Dispatch event to notify header
        window.dispatchEvent(new Event('loginStatusChanged'));
      }
      // Redirect to login
      window.location.href = '/login';
    }
  }
}
