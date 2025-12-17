import { Component, OnInit, inject, signal } from '@angular/core';
import { ProductCardComponent } from './product-card/product-card.component';
import { ProductServiceService } from '../../services/product-service.service';

@Component({
  selector: 'app-products-list',
  imports: [ProductCardComponent],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-10 md:mb-12">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3">
            Our Products
          </h1>
          <p class="text-gray-600 text-lg md:text-xl max-w-2xl">
            Discover amazing products at great prices
          </p>
        </div>

        <!-- Sorting & Filter Bar -->
        <div
          class="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        >
          <div class="text-sm text-gray-600">
            Showing {{ productService.products().length }} products
            @if(productService.selectedCategory()) {
            <span class="font-semibold">in {{ productService.selectedCategory() }}</span>
            }
          </div>
          <select
            [value]="sortBy()"
            (change)="onSortChange($event)"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Sort by</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
            <option value="name-desc">Name: Z-A</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>

        @if(productService.isLoading()) {
        <div class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"
          ></div>
          <p class="mt-4 text-gray-600">Loading products...</p>
        </div>
        } @else if(productService.products().length === 0) {
        <div class="text-center py-12">
          <p class="text-gray-600">No products found.</p>
        </div>
        } @else {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          @for(product of productService.products(); track product.id ){
          <app-product-card [product]="product" />
          }
        </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductsListComponent implements OnInit {
  productService = inject(ProductServiceService);
  sortBy = signal('');

  async ngOnInit() {
    await this.productService.getAllProducts();
  }

  onSortChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.sortBy.set(value);
    if (value) {
      this.productService.sortProducts(value);
    }
  }
}
