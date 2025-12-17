import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-register',
  imports: [RouterLink, FormsModule],
  template: `
    <div class="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p class="text-gray-600">Sign up to get started</p>
        </div>

        <div class="bg-white rounded-xl shadow-md p-8">
          <form (ngSubmit)="onRegister()" class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                [(ngModel)]="name"
                name="name"
                required
                placeholder="Enter your full name"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                placeholder="Enter your email"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                [(ngModel)]="password"
                name="password"
                required
                placeholder="Create a password"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password"
                [(ngModel)]="confirmPassword"
                name="confirmPassword"
                required
                placeholder="Confirm your password"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <label class="flex items-center">
              <input type="checkbox" [(ngModel)]="agreeToTerms" name="agreeToTerms" required class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span class="ml-2 text-sm text-gray-600">I agree to the <a href="#" class="text-blue-600 hover:underline">Terms and Conditions</a></span>
            </label>

            <button
              type="submit"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Create Account
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-sm text-gray-600">
              Already have an account?
              <a routerLink="/login" class="text-blue-600 hover:underline font-medium">Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class RegisterComponent {
  router = inject(Router);
  toastService = inject(ToastService);

  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  agreeToTerms = false;

  onRegister() {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.toastService.error('Please fill all fields');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.toastService.error('Passwords do not match');
      return;
    }

    if (!this.agreeToTerms) {
      this.toastService.error('Please agree to the terms and conditions');
      return;
    }

    // Mock registration - in real app, this would call an API
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', this.email);
      localStorage.setItem('userName', this.name);
      // Dispatch custom event to notify header
      window.dispatchEvent(new Event('storage'));
    }

    this.toastService.success('Account created successfully!');
    setTimeout(() => {
      this.router.navigate(['/profile']).then(() => {
        // Force header update
        window.dispatchEvent(new Event('loginStatusChanged'));
      });
    }, 500);
  }
}

