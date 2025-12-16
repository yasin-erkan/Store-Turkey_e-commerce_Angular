import { Component, inject, signal } from '@angular/core';
import { PrimaryButtonComponent } from '../primary-button/primary-button.component';
import { CartService } from '../../services/cart.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButtonComponent, RouterLink, RouterLinkActive],
  template: `
    <header
      class="bg-white border-b border-gray-200 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-white/95"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div class="flex justify-between items-center min-h-[60px] md:min-h-[80px] gap-4">
          <!-- Logo Section -->
          <a
            routerLink="/"
            class="flex items-center gap-3 md:gap-4 group cursor-pointer flex-shrink-0"
          >
            <div
              class="w-14 h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105"
            >
              <span class="text-white font-extrabold text-xl md:text-2xl lg:text-3xl tracking-tight"
                >ST</span
              >
            </div>
            <div class="flex flex-col gap-0.5">
              <span
                class="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors"
              >
                Store Turkey
              </span>
              <span
                class="text-xs md:text-sm lg:text-base text-gray-500 hidden sm:block font-medium"
              >
                Your Shopping Destination
              </span>
            </div>
          </a>

          <!-- Navigation Menu - Desktop -->
          <nav class="hidden lg:flex items-center gap-6 flex-1 justify-center">
            <a
              routerLink="/"
              routerLinkActive="text-blue-600 font-semibold"
              [routerLinkActiveOptions]="{ exact: true }"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
            >
              Home
            </a>
            <a
              routerLink="/products"
              routerLinkActive="text-blue-600 font-semibold"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
            >
              Products
            </a>
            <button
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-gray-50 opacity-50 cursor-not-allowed"
              disabled
              title="Coming soon"
            >
              Categories
            </button>
          </nav>

          <!-- Search Bar - Desktop (Placeholder for future feature) -->
          <div class="hidden xl:flex flex-1 max-w-md mx-4">
            <div class="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                disabled
                class="w-full px-4 py-2.5 pl-10 pr-4 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent opacity-50 cursor-not-allowed"
                title="Search feature coming soon"
              />
              <svg
                class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          <!-- Right Side Actions -->
          <div class="flex items-center gap-3 md:gap-4 flex-shrink-0">
            <!-- Wishlist Button (Future Feature) -->
            <button
              class="relative hidden md:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg text-gray-600 hover:text-red-500 hover:bg-red-50 transition-all opacity-50 cursor-not-allowed"
              disabled
              title="Wishlist coming soon"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            <!-- User Menu (Future Feature) -->
            <button
              class="hidden lg:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all opacity-50 cursor-not-allowed"
              disabled
              title="Login coming soon"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>

            <!-- Cart Button -->
            <a
              routerLink="/cart"
              class="relative flex items-center gap-2 md:gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 md:px-6 lg:px-7 py-2.5 md:py-3 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span class="hidden sm:inline text-sm md:text-base lg:text-lg">Cart</span>
              @if(cartService.cart().length > 0) {
              <span
                class="absolute -top-2 -right-2 bg-red-500 text-white text-xs md:text-sm font-bold rounded-full h-5 w-5 md:h-6 md:w-6 flex items-center justify-center shadow-lg animate-pulse border-2 border-white"
              >
                {{ cartService.cart().length }}
              </span>
              }
            </a>

            <!-- Mobile Menu Button -->
            <button
              class="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              (click)="mobileMenuOpen.set(!mobileMenuOpen())"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                @if(mobileMenuOpen()) {
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                } @else {
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        @if(mobileMenuOpen()) {
        <div class="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
          <nav class="flex flex-col gap-2">
            <a
              routerLink="/"
              routerLinkActive="text-blue-600 font-semibold bg-blue-50"
              [routerLinkActiveOptions]="{ exact: true }"
              (click)="mobileMenuOpen.set(false)"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Home
            </a>
            <a
              routerLink="/products"
              routerLinkActive="text-blue-600 font-semibold bg-blue-50"
              (click)="mobileMenuOpen.set(false)"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Products
            </a>
            <button
              class="text-gray-700 opacity-50 cursor-not-allowed font-medium px-4 py-2 rounded-lg text-left"
              disabled
            >
              Categories (Coming soon)
            </button>
            <button
              class="text-gray-700 opacity-50 cursor-not-allowed font-medium px-4 py-2 rounded-lg text-left"
              disabled
            >
              Search (Coming soon)
            </button>
            <button
              class="text-gray-700 opacity-50 cursor-not-allowed font-medium px-4 py-2 rounded-lg text-left"
              disabled
            >
              Wishlist (Coming soon)
            </button>
            <button
              class="text-gray-700 opacity-50 cursor-not-allowed font-medium px-4 py-2 rounded-lg text-left"
              disabled
            >
              Login (Coming soon)
            </button>
          </nav>
        </div>
        }
      </div>
    </header>
  `,
  styles: ``,
})
export class Header {
  cartService = inject(CartService);
  mobileMenuOpen = signal(false);
}
