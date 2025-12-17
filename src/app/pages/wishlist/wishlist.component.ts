import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../services/wishlist.service';
import { ProductCardComponent } from '../products-list/product-card/product-card.component';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink, ProductCardComponent],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-10 md:mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3">
              My Wishlist
            </h1>
            <p class="text-gray-600 text-lg md:text-xl max-w-2xl">
              Your favorite products
            </p>
          </div>
          @if(wishlistService.wishlist().length > 0) {
          <div class="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm">
            {{ wishlistService.wishlist().length }} item{{ wishlistService.wishlist().length !== 1 ? 's' : '' }}
          </div>
          }
        </div>

        @if(wishlistService.wishlist().length === 0) {
        <div class="bg-white rounded-xl shadow-md p-12 text-center">
          <div class="text-6xl mb-4">❤️</div>
          <h3 class="text-xl font-semibold text-gray-700 mb-2">Your wishlist is empty</h3>
          <p class="text-gray-500 mb-6">Add some products to your wishlist!</p>
          <a
            routerLink="/products"
            class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Browse Products
          </a>
        </div>
        } @else {
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <p class="text-gray-600">
              You have <span class="font-semibold text-gray-900">{{ wishlistService.wishlist().length }}</span> 
              {{ wishlistService.wishlist().length === 1 ? 'item' : 'items' }} in your wishlist
            </p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            @for(product of wishlistService.wishlist(); track product.id) {
            <app-product-card [product]="product" />
            }
          </div>
        </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class WishlistComponent {
  wishlistService = inject(WishlistService);
}

