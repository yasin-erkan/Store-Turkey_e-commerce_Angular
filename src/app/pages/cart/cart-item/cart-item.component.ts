import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { ButtonComponent } from '../../../components/button/button.component';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [ButtonComponent],
  template: `
    <div
      class="bg-white shadow-md rounded-xl p-4 md:p-6 flex gap-4 md:gap-6 items-center hover:shadow-lg transition-shadow"
    >
      <img
        [src]="item().image"
        [alt]="item().title"
        class="w-20 h-20 md:w-24 md:h-24 object-contain rounded-lg bg-gray-50 p-2"
      />
      <div class="flex-1 flex flex-col gap-1 min-w-0">
        <span class="text-sm md:text-md font-bold text-gray-800 line-clamp-2">{{
          item().title
        }}</span>
        <span class="text-lg font-semibold text-blue-600">{{ '$' + item().price }}</span>
      </div>
      <div class="flex-shrink-0">
        <app-button
          label="Remove"
          [buttonClass]="'text-red-600 hover:text-red-700 hover:bg-red-50'"
          (btnClicked)="cartService.removeFromCart(item().id)"
        />
      </div>
    </div>
  `,
  styles: ``,
})
export class CartItemComponent {
  cartService = inject(CartService);
  item = input.required<Product>();
}
