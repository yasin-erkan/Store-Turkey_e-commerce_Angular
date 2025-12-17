import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  imports: [],
  template: `
    <div class="fixed top-4 right-4 z-[9999] flex flex-col gap-2">
      @for(toast of toastService.toasts(); track toast.id) {
      <div
        class="px-6 py-4 rounded-lg shadow-lg min-w-[300px] max-w-md animate-slide-in-right"
        [class]="
          toast.type === 'success'
            ? 'bg-green-500 text-white'
            : toast.type === 'error'
              ? 'bg-red-500 text-white'
              : 'bg-blue-500 text-white'
        "
      >
        <div class="flex items-center justify-between gap-4">
          <span>{{ toast.message }}</span>
          <button
            (click)="toastService.remove(toast.id)"
            class="text-white hover:text-gray-200 transition-colors"
          >
            ✕
          </button>
        </div>
      </div>
      }
    </div>
  `,
  styles: `
    @keyframes slide-in-right {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    .animate-slide-in-right {
      animation: slide-in-right 0.3s ease-out;
    }
  `,
})
export class ToastComponent {
  toastService = inject(ToastService);
}

