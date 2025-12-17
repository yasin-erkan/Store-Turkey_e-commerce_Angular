import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductServiceService } from '../../services/product-service.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { ToastService } from '../../services/toast.service';
import { PrimaryButtonComponent } from '../../components/primary-button/primary-button.component';
import { ProductCardComponent } from '../products-list/product-card/product-card.component';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, PrimaryButtonComponent, ProductCardComponent],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        @if(productService.isLoading()) {
        <div class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"
          ></div>
          <p class="mt-4 text-gray-600">Loading product...</p>
        </div>
        } @else if(productService.product()) {
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
          <div class="flex flex-col lg:flex-row">
            <!-- Image Section -->
            <div class="lg:w-1/2 p-8 bg-gray-50 flex items-center justify-center">
              <img
                [src]="productService.product()!.image"
                [alt]="productService.product()!.title"
                class="max-w-full max-h-[600px] object-contain"
              />
            </div>

            <!-- Details Section -->
            <div class="lg:w-1/2 p-8 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
                    {{ productService.product()!.title }}
                  </h1>
                  <button
                    (click)="toggleWishlist()"
                    class="p-2 rounded-full transition-colors"
                    [class]="
                      wishlistService.isInWishlist(productService.product()!.id)
                        ? 'text-red-500 bg-red-50'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                    "
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-6 w-6"
                      [attr.fill]="
                        wishlistService.isInWishlist(productService.product()!.id)
                          ? 'currentColor'
                          : 'none'
                      "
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

                <div class="mb-6">
                  <span class="text-4xl font-bold text-blue-600"
                    >{{ '$' + productService.product()!.price }}</span
                  >
                  @if(productService.product()!.stock) {
                  <p class="text-sm text-gray-600 mt-2">
                    Stock: {{ productService.product()!.stock }} available
                  </p>
                  }
                </div>

                <!-- Rating -->
                <div class="mb-6 flex items-center gap-4">
                  <div class="flex items-center">
                    @for(star of [1,2,3,4,5]; track star) {
                    <svg
                      class="h-5 w-5"
                      [class.text-yellow-400]="star <= getRating()"
                      [class.text-gray-300]="star > getRating()"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                    }
                  </div>
                  <span class="text-sm text-gray-600">({{ getReviewCount() }} reviews)</span>
                </div>

                <!-- Description -->
                <div class="mb-8">
                  <h3 class="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                  <p class="text-gray-700 leading-relaxed">
                    {{ productService.product()!.title }} - Discover this amazing product with premium quality and great value. Perfect addition to your collection. Made with high-quality materials and designed for durability.
                  </p>
                </div>

                <!-- Quantity Selector -->
                <div class="mb-6">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <div class="flex items-center gap-3">
                    <button
                      (click)="decreaseQuantity()"
                      [disabled]="quantity() <= 1"
                      class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      -
                    </button>
                    <span class="px-6 py-2 border border-gray-300 rounded-lg font-semibold min-w-[60px] text-center">
                      {{ quantity() }}
                    </span>
                    <button
                      (click)="increaseQuantity()"
                      [disabled]="quantity() >= (productService.product()!.stock ?? 1)"
                      class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      +
                    </button>
                    <span class="text-sm text-gray-600 ml-2">
                      {{ productService.product()!.stock }} available
                    </span>
                  </div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <app-primary-button
                  label="Add to Cart"
                  (btnClicked)="addToCart()"
                />
                <a
                  routerLink="/products"
                  class="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors text-center"
                >
                  Back to Products
                </a>
              </div>
            </div>
          </div>
        </div>
        } @else {
        <div class="text-center py-12">
          <p class="text-gray-600">Product not found.</p>
          <a routerLink="/products" class="text-blue-600 hover:underline mt-4 inline-block"
            >Back to Products</a
          >
        </div>
        }

        <!-- Related Products -->
        @if(productService.product() && relatedProducts().length > 0) {
        <div class="mt-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-8">Related Products</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for(product of relatedProducts(); track product.id) {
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
export class ProductDetailComponent implements OnInit {
  productService = inject(ProductServiceService);
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  toastService = inject(ToastService);
  route = inject(ActivatedRoute);

  quantity = signal(1);
  relatedProducts = signal<any[]>([]);

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      await this.productService.getProductById(+id);
      this.loadRelatedProducts();
    }
  }

  loadRelatedProducts() {
    const currentProduct = this.productService.product();
    if (currentProduct) {
      const allProducts = this.productService.allProducts();
      // Get 4 random products excluding current one
      const filtered = allProducts.filter((p) => p.id !== currentProduct.id);
      const shuffled = filtered.sort(() => 0.5 - Math.random());
      this.relatedProducts.set(shuffled.slice(0, 4));
    }
  }

  getRating(): number {
    // Mock rating - in real app, this would come from API
    return 4.5;
  }

  getReviewCount(): number {
    // Mock review count
    return Math.floor(Math.random() * 100) + 10;
  }

  increaseQuantity() {
    const product = this.productService.product();
    if (product && product.stock && this.quantity() < product.stock) {
      this.quantity.set(this.quantity() + 1);
    }
  }

  decreaseQuantity() {
    if (this.quantity() > 1) {
      this.quantity.set(this.quantity() - 1);
    }
  }

  addToCart() {
    const product = this.productService.product();
    if (product) {
      // Add multiple quantities
      for (let i = 0; i < this.quantity(); i++) {
        this.cartService.addToCart(product);
      }
      this.toastService.success(`${this.quantity()} item(s) added to cart!`);
      this.quantity.set(1); // Reset quantity
    }
  }

  toggleWishlist() {
    const product = this.productService.product();
    if (product) {
      this.wishlistService.toggleWishlist(product);
      if (this.wishlistService.isInWishlist(product.id)) {
        this.toastService.success('Added to wishlist!');
      } else {
        this.toastService.info('Removed from wishlist');
      }
    }
  }
}

