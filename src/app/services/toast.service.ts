import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  toasts = signal<Toast[]>([]);
  private toastId = 0;

  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    const toast: Toast = {
      id: this.toastId++,
      message,
      type,
    };
    this.toasts.set([...this.toasts(), toast]);
    
    setTimeout(() => {
      this.remove(toast.id);
    }, 3000);
  }

  success(message: string) {
    this.show(message, 'success');
  }

  error(message: string) {
    this.show(message, 'error');
  }

  info(message: string) {
    this.show(message, 'info');
  }

  remove(id: number) {
    this.toasts.set(this.toasts().filter((t) => t.id !== id));
  }
}

