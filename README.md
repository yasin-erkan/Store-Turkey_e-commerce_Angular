# 🛒 E-commerce Angular - Store Turkey

A modern e-commerce application built with Angular 19, featuring a clean UI, shopping cart functionality, and product management. This project is currently in active development with new features being added regularly.

![E-commerce Demo](./src/assets/angular_ecoomerce.gif)

## 🚀 Features

### ✅ Current Features

#### 🛍️ Shopping Features
- **Product Listing**: Browse all products from FakeStoreAPI with real-time loading
- **Product Detail Page**: Detailed product view with quantity selector, ratings, and related products
- **Shopping Cart**: Add/remove products with quantity management and duplicate prevention
- **Cart Summary**: Order summary with computed total price calculation
- **Checkout Page**: Complete checkout form with validation (mock payment)
- **Wishlist/Favorites**: Save favorite products with localStorage persistence

#### 🔍 Navigation & Search
- **Search Functionality**: Real-time product search with autocomplete
- **Category Navigation**: Filter products by categories with dropdown menu
- **Sorting**: Sort products by price (low/high), name (A-Z/Z-A), and popularity
- **Sticky Header**: Always-visible navigation header with smooth scrolling

#### 👤 User Features
- **User Authentication**: Login and register pages with form validation
- **User Profile**: Complete profile page with account information and order history
- **User Menu**: Dropdown menu with profile, wishlist, cart, and logout options
- **Order History**: View past orders with status tracking

#### 🎨 UI/UX Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, professional design with smooth animations and hover effects
- **Loading States**: User-friendly loading indicators and skeleton screens
- **Toast Notifications**: Success/error/info notifications for user actions
- **Stock Management**: Product stock status display with visual indicators
- **Mobile Menu**: Responsive hamburger menu for mobile devices

#### 💾 Data Management
- **LocalStorage**: Persist cart and wishlist data in browser storage
- **Duplicate Prevention**: Smart cart management prevents duplicate items
- **Quantity Management**: Increase/decrease product quantities in cart

## 🛠️ Tech Stack

- **Framework**: Angular 19
- **Styling**: Tailwind CSS
- **State Management**: Angular Signals
- **API**: FakeStoreAPI
- **Language**: TypeScript

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
# or
ng serve

# Build for production
npm run build
# or
ng build
```

Navigate to `http://localhost:4200/` to see the application.

## 🎯 Future Enhancements

### 🔥 High Priority
- [ ] **Pagination**: Product pagination or infinite scroll for better performance
- [ ] **Product Reviews**: Add and view product reviews with ratings
- [ ] **Advanced Filtering**: Filter by price range, rating, and multiple categories
- [ ] **Image Gallery**: Multiple product images with zoom functionality
- [ ] **Order Tracking**: Real-time order status updates

### 🚀 Additional Features
- [ ] **Payment Integration**: Real payment gateway integration (Stripe, PayPal)
- [ ] **Email Notifications**: Order confirmation and shipping updates
- [ ] **Product Comparison**: Compare multiple products side-by-side
- [ ] **Recently Viewed**: Track and display recently viewed products
- [ ] **Social Sharing**: Share products on social media
- [ ] **Multi-language Support**: Internationalization (i18n)
- [ ] **Dark Mode**: Theme switching functionality

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/          # Navigation header with logo, menu, search, user dropdown
│   │   ├── primary-button/  # Reusable primary button component
│   │   ├── button/          # Secondary button component
│   │   └── toast/           # Toast notification component
│   ├── pages/
│   │   ├── products-list/   # Product listing page with sorting and filtering
│   │   │   └── product-card/ # Product card component with wishlist integration
│   │   ├── product-detail/  # Product detail page with quantity selector and ratings
│   │   ├── cart/            # Shopping cart page with order summary
│   │   │   └── cart-item/   # Cart item component with quantity management
│   │   ├── checkout/        # Checkout page with form validation
│   │   ├── wishlist/        # Wishlist page
│   │   ├── profile/         # User profile page with order history
│   │   ├── login/           # Login page
│   │   └── register/        # Registration page
│   ├── services/
│   │   ├── cart.service.ts       # Cart state management with localStorage
│   │   ├── product-service.service.ts  # Product API service with error handling
│   │   ├── wishlist.service.ts   # Wishlist management with localStorage
│   │   └── toast.service.ts      # Toast notification service
│   ├── models/
│   │   └── products.model.ts     # Product interface definition
│   └── app.routes.ts        # Application routes configuration
```

## 🎨 Design Features

- **Modern Logo**: Gradient logo with "ST" initials and hover animations
- **Sticky Header**: Always visible navigation with backdrop blur effect
- **Card-based Layout**: Clean product cards with hover effects and stock badges
- **Responsive Grid**: Adapts to different screen sizes (1-4 columns)
- **Smooth Animations**: Transitions, hover effects, and pulse animations
- **Professional Spacing**: Consistent padding and margins throughout
- **Mobile-First**: Responsive design with mobile menu
- **Color Scheme**: Blue-purple gradient theme with professional grays

## 🔧 Development

### Code Style

- Uses Prettier for code formatting
- Follows Angular best practices
- Standalone components architecture
- Signals for reactive state management

### API Integration

Currently using [FakeStoreAPI](https://fakestoreapi.com/) for product data.

## 📝 Development Status

**Current Version**: v1.0.0 (Production Ready)

A fully functional e-commerce application with all core features implemented.

### ✅ Completed Features

- ✅ Product listing with API integration
- ✅ Product detail pages with quantity selector
- ✅ Search functionality (real-time)
- ✅ Category navigation with dropdown
- ✅ Product sorting (price, name, popularity)
- ✅ Shopping cart with quantity management
- ✅ Duplicate prevention in cart
- ✅ Wishlist/Favorites system
- ✅ Checkout page with form validation
- ✅ User authentication (login/register)
- ✅ User profile with order history
- ✅ Toast notifications
- ✅ LocalStorage persistence
- ✅ Responsive design (mobile-first)
- ✅ Sticky header navigation
- ✅ User menu dropdown

## 🤝 Contributing

This is a personal learning project, but suggestions and feedback are welcome!

## 📝 License

This project is open source and available for learning purposes.

## 👨‍💻 Author

Built with ❤️ using Angular 19

---

**Note**: This project is in active development. Check back regularly for new features!
