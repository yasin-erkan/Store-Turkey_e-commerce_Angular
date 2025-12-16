import { Component, OnInit, signal } from '@angular/core';
import { Product } from '../../models/products.model';
import { ProductCardComponent } from './product-card/product-card.component';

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
        @if(products().length === 0) {
        <div class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"
          ></div>
          <p class="mt-4 text-gray-600">Loading products...</p>
        </div>
        } @else {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          @for(product of products(); track product.id ){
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
  products = signal<Product[]>([]);

  async ngOnInit() {
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      const data = await res.json();

      const mappedProducts: Product[] = data.map((item: any) => ({
        id: item.id,
        title: item.title,
        image: item.image,
        price: item.price,
        stock: Math.floor(Math.random() * 200) + 1,
      }));
      this.products.set(mappedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  }
}
