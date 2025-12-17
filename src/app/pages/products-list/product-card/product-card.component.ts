import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/products.model';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButtonComponent, RouterLink],
  template: `
    <div
      class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group border border-gray-100"
    >
      <div class="relative">
        <div class="absolute top-3 left-3 z-10 flex gap-2">
          <button
            (click)="toggleWishlist()"
            class="p-2 rounded-full bg-white shadow-md transition-colors"
            [class]="
              wishlistService.isInWishlist(product().id)
                ? 'text-red-500'
                : 'text-gray-400 hover:text-red-500'
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              [attr.fill]="wishlistService.isInWishlist(product().id) ? 'currentColor' : 'none'"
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
        </div>
        <div class="absolute top-3 right-3 z-10">
          <span
            class="px-2 py-1 rounded-full text-xs font-semibold shadow-sm"
            [class]="
              (product().stock ?? 0) > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            "
          >
            @if((product().stock ?? 0) > 0) { {{ product().stock }} left } @else { Out of Stock }
          </span>
        </div>
        <a [routerLink]="['/product', product().id]">
          <div
            class="w-full h-[250px] md:h-[300px] bg-gray-50 flex items-center justify-center p-4 group-hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <img
              [src]="product().image"
              [alt]="product().title"
              class="w-full h-full object-contain transition-transform group-hover:scale-105 duration-300"
            />
          </div>
        </a>
      </div>

      <div class="p-5 flex flex-col gap-3 flex-1">
        <a [routerLink]="['/product', product().id]" class="hover:text-blue-600 transition-colors">
          <h3 class="text-base font-bold text-gray-900 line-clamp-2 min-h-[3rem]">
            {{ product().title }}
          </h3>
        </a>
        <div class="flex items-baseline justify-between mt-auto">
          <span class="text-2xl font-bold text-blue-600">{{ '$' + product().price }}</span>
        </div>
        <app-primary-button
          label="Add to Cart"
          (btnClicked)="addToCart()"
        />
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductCardComponent {
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  toastService = inject(ToastService);
  product = input.required<Product>();

  addToCart() {
    this.cartService.addToCart(this.product());
    this.toastService.success('Added to cart!');
  }

  toggleWishlist() {
    this.wishlistService.toggleWishlist(this.product());
    if (this.wishlistService.isInWishlist(this.product().id)) {
      this.toastService.success('Added to wishlist!');
    } else {
      this.toastService.info('Removed from wishlist');
    }
  }
}
