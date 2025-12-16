import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  template: `
    <button
      (click)="btnClicked.emit()"
      [class]="
        'text-black bg-white px-5 py-2 rounded-xl shadow-md hover:opacity-50 ' +
        (buttonClass() || '')
      "
    >
      {{ label() }}
    </button>
  `,
  styles: ``,
})
export class ButtonComponent {
  label = input();
  buttonClass = input<string>();
  btnClicked = output();
}
