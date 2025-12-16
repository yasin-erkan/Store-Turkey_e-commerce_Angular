import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-primary-button',
  imports: [RouterLink],
  template: `
    @if(routerLink()) {
    <a
      [routerLink]="routerLink()"
      class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2"
    >
      <span>{{ label() }}</span>
    </a>
    } @else {
    <button
      (click)="btnClicked.emit()"
      class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
    >
      {{ label() }}
    </button>
    }
  `,
  styles: ``,
})
export class PrimaryButtonComponent {
  label = input('');
  routerLink = input<string>();
  btnClicked = output();
}
