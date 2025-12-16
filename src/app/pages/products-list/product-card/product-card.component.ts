import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButtonComponent],
  template: `
    <div
      class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group border border-gray-100"
    >
      <div class="relative">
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
        <div
          class="w-full h-[250px] md:h-[300px] bg-gray-50 flex items-center justify-center p-4 group-hover:bg-gray-100 transition-colors"
        >
          <img
            [src]="product().image"
            [alt]="product().title"
            class="w-full h-full object-contain transition-transform group-hover:scale-105 duration-300"
          />
        </div>
      </div>

      <div class="p-5 flex flex-col gap-3 flex-1">
        <h3 class="text-base font-bold text-gray-900 line-clamp-2 min-h-[3rem]">
          {{ product().title }}
        </h3>
        <div class="flex items-baseline justify-between mt-auto">
          <span class="text-2xl font-bold text-blue-600">{{ '$' + product().price }}</span>
        </div>
        <app-primary-button label="Add to Cart" (btnClicked)="cartService.addToCart(product())" />
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductCardComponent {
  cartService = inject(CartService);
  product = input.required<Product>();
}
