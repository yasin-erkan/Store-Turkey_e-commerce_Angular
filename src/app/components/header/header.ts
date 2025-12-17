import { Component, inject, signal, OnInit } from '@angular/core';
import { PrimaryButtonComponent } from '../primary-button/primary-button.component';
import { CartService } from '../../services/cart.service';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { ProductServiceService } from '../../services/product-service.service';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header
      class="bg-white border-b border-gray-200 shadow-lg sticky top-0 z-[100] backdrop-blur-sm bg-white/95"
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
              routerLink="/products"
              routerLinkActive="text-blue-600 font-semibold"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
            >
              Products
            </a>
            <!-- Categories Dropdown -->
            <div class="relative group">
              <button
                class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-1"
                (click)="categoriesDropdownOpen.set(!categoriesDropdownOpen())"
              >
                Categories
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 transition-transform"
                  [class.rotate-180]="categoriesDropdownOpen()"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              @if(categoriesDropdownOpen()) {
              <div
                class="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
              >
                <button
                  (click)="selectCategory(null)"
                  class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                  [class.text-blue-600]="productService.selectedCategory() === null"
                >
                  All Categories
                </button>
                @for(category of productService.categories(); track category) {
                <button
                  (click)="selectCategory(category)"
                  class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors capitalize"
                  [class.text-blue-600]="productService.selectedCategory() === category"
                >
                  {{ category }}
                </button>
                }
              </div>
              }
            </div>
          </nav>

          <!-- Search Bar - Desktop -->
          <div class="hidden xl:flex flex-1 max-w-md mx-4">
            <div class="relative w-full">
              <input
                type="text"
                [value]="searchQuery()"
                (input)="onSearch($event)"
                placeholder="Search products..."
                class="w-full px-4 py-2.5 pl-10 pr-4 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
            <!-- Wishlist Button -->
            <a
              routerLink="/wishlist"
              class="relative hidden md:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg text-gray-600 hover:text-red-500 hover:bg-red-50 transition-all"
              title="Wishlist"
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
              @if(wishlistService.wishlist().length > 0) {
              <span
                class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
              >
                {{ wishlistService.wishlist().length }}
              </span>
              }
            </a>

            <!-- User Menu -->
            @if(isLoggedIn()) {
            <div class="relative hidden lg:block user-menu-container">
              <button
                (click)="userMenuOpen.set(!userMenuOpen()); $event.stopPropagation()"
                class="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
                title="User Menu"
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
              @if(userMenuOpen()) {
              <div
                class="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                (click)="$event.stopPropagation()"
              >
                <div class="px-4 py-3 border-b border-gray-200">
                  <p class="text-sm font-semibold text-gray-900">{{ getUserEmail() }}</p>
                  <p class="text-xs text-gray-500">Signed in</p>
                </div>
                <a
                  routerLink="/profile"
                  (click)="userMenuOpen.set(false)"
                  class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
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
                  <span>My Profile</span>
                </a>
                <a
                  routerLink="/wishlist"
                  (click)="userMenuOpen.set(false)"
                  class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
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
                  <span>Wishlist</span>
                  @if(wishlistService.wishlist().length > 0) {
                  <span
                    class="ml-auto bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                  >
                    {{ wishlistService.wishlist().length }}
                  </span>
                  }
                </a>
                <a
                  routerLink="/cart"
                  (click)="userMenuOpen.set(false)"
                  class="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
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
                  <span>Cart</span>
                  @if(cartService.totalItems() > 0) {
                  <span
                    class="ml-auto bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                  >
                    {{ cartService.totalItems() }}
                  </span>
                  }
                </a>
                <div class="border-t border-gray-200 my-2"></div>
                <button
                  (click)="logout()"
                  class="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors text-left"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
              }
            </div>
            } @else {
            <a
              routerLink="/login"
              class="hidden lg:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
              title="Login"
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
            </a>
            }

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
              @if(cartService.totalItems() > 0) {
              <span
                class="absolute -top-2 -right-2 bg-red-500 text-white text-xs md:text-sm font-bold rounded-full h-5 w-5 md:h-6 md:w-6 flex items-center justify-center shadow-lg animate-pulse border-2 border-white"
              >
                {{ cartService.totalItems() }}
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
          <!-- Mobile Search -->
          <div class="mb-4">
            <div class="relative">
              <input
                type="text"
                [value]="searchQuery()"
                (input)="onSearch($event)"
                placeholder="Search products..."
                class="w-full px-4 py-2.5 pl-10 pr-4 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
          <nav class="flex flex-col gap-2">
            <a
              routerLink="/products"
              routerLinkActive="text-blue-600 font-semibold bg-blue-50"
              (click)="mobileMenuOpen.set(false)"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Products
            </a>
            <div class="border-t border-gray-200 pt-2 mt-2">
              <p class="text-xs font-semibold text-gray-500 uppercase px-4 py-2">Categories</p>
              <button
                (click)="selectCategory(null); mobileMenuOpen.set(false)"
                class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors rounded-lg"
                [class.text-blue-600]="productService.selectedCategory() === null"
              >
                All Categories
              </button>
              @for(category of productService.categories(); track category) {
              <button
                (click)="selectCategory(category); mobileMenuOpen.set(false)"
                class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors rounded-lg capitalize"
                [class.text-blue-600]="productService.selectedCategory() === category"
              >
                {{ category }}
              </button>
              }
            </div>
            <button
              class="text-gray-700 opacity-50 cursor-not-allowed font-medium px-4 py-2 rounded-lg text-left"
              disabled
            >
              Wishlist (Coming soon)
            </button>
            @if(isLoggedIn()) {
            <a
              routerLink="/profile"
              routerLinkActive="text-blue-600 font-semibold bg-blue-50"
              (click)="mobileMenuOpen.set(false)"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Profile
            </a>
            } @else {
            <a
              routerLink="/login"
              routerLinkActive="text-blue-600 font-semibold bg-blue-50"
              (click)="mobileMenuOpen.set(false)"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Login
            </a>
            }
          </nav>
        </div>
        }
      </div>
    </header>
  `,
  styles: ``,
})
export class Header implements OnInit {
  cartService = inject(CartService);
  productService = inject(ProductServiceService);
  wishlistService = inject(WishlistService);
  router = inject(Router);
  mobileMenuOpen = signal(false);
  categoriesDropdownOpen = signal(false);
  userMenuOpen = signal(false);
  searchQuery = signal('');
  isLoggedIn = signal(false);

  ngOnInit() {
    this.productService.getAllCategories();
    this.checkLoginStatus();
    // Listen for storage changes (when user logs in/out in another tab)
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', () => {
        this.checkLoginStatus();
      });
      // Listen for custom login status change event
      window.addEventListener('loginStatusChanged', () => {
        this.checkLoginStatus();
      });
      // Close dropdowns when clicking outside
      document.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        if (!target.closest('.user-menu-container')) {
          this.userMenuOpen.set(false);
        }
        if (!target.closest('.categories-dropdown-container')) {
          this.categoriesDropdownOpen.set(false);
        }
      });
    }
  }

  checkLoginStatus() {
    if (typeof window !== 'undefined' && window.localStorage) {
      this.isLoggedIn.set(localStorage.getItem('isLoggedIn') === 'true');
    }
  }

  getUserEmail(): string {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem('userEmail') || 'User';
    }
    return 'User';
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.dispatchEvent(new Event('loginStatusChanged'));
      }
      this.userMenuOpen.set(false);
      this.router.navigate(['/login']);
    }
  }

  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    this.searchQuery.set(query);

    if (query.trim() === '') {
      // Boşsa tüm ürünleri göster
      if (this.productService.selectedCategory()) {
        // Eğer kategori seçiliyse, o kategorideki ürünleri göster
        this.productService.getProductsByCategory(this.productService.selectedCategory()!);
      } else {
        this.productService.products.set(this.productService.allProducts());
      }
    } else {
      // Arama yap
      this.productService.searchProducts(query);
    }
  }

  async selectCategory(category: string | null) {
    this.categoriesDropdownOpen.set(false);

    if (category === null) {
      this.productService.resetCategory();
    } else {
      await this.productService.getProductsByCategory(category);
    }

    // Products sayfasına yönlendir
    if (this.router.url !== '/products') {
      this.router.navigate(['/products']);
    }
  }
}
