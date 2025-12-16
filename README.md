# 🛒 E-commerce Angular - Store Turkey

A modern e-commerce application built with Angular 19, featuring a clean UI, shopping cart functionality, and product management. This project is currently in active development with new features being added regularly.

## 🚀 Features

### ✅ Current Features

- **Product Listing**: Browse all products from FakeStoreAPI with real-time loading
- **Shopping Cart**: Add/remove products with real-time updates and badge counter
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, professional design with smooth animations and hover effects
- **Cart Summary**: Order summary with computed total price calculation
- **Loading States**: User-friendly loading indicators
- **Stock Management**: Product stock status display with visual indicators
- **Professional Header**: Sticky header with logo, navigation menu, and cart button
- **Mobile Menu**: Responsive hamburger menu for mobile devices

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

## 📸 Screenshots

<div align="center">

### 🏠 Main Page

<img src="./src/assets/main-min.png" alt="Main Page" width="900" style="border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-bottom: 20px;"/>

### 📦 Products List

<img src="./src/assets/productlist-min.png" alt="Products List" width="900" style="border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-bottom: 20px;"/>

### 🛒 Shopping Cart

<img src="./src/assets/shoppingcart.png" alt="Shopping Cart" width="900" style="border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-bottom: 20px;"/>

### 📱 Mobile View - Order Summary

<img src="./src/assets/totalsummary_mobile-min.png" alt="Mobile Order Summary" width="400" style="border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"/>

</div>

## 🎯 Planned Features

### 🔥 High Priority (Next Phase)

- [ ] **Product Detail Page**: Individual product pages with full details, images gallery
- [ ] **Search & Filtering**: Search products by name, filter by category and price range
- [ ] **Cart Improvements**: Quantity increase/decrease, prevent duplicate items, update quantities
- [ ] **Product Service**: Centralized API calls with error handling and retry logic
- [ ] **Toast Notifications**: Success/error notifications for user actions
- [ ] **LocalStorage**: Persist cart data in browser storage

### 🚀 Additional Features (Future Phases)

- [ ] **Wishlist/Favorites**: Save favorite products (UI ready in header)
- [ ] **Checkout Page**: Order form with validation and payment integration
- [ ] **Pagination**: Product pagination or infinite scroll
- [ ] **Product Ratings**: Display and manage product ratings with stars
- [ ] **Loading & Error States**: Skeleton loaders and error boundaries
- [ ] **Sorting**: Sort products by price, name, popularity
- [ ] **Category Navigation**: Filter products by categories (UI ready in header)
- [ ] **User Authentication**: Login/register functionality (UI ready in header)
- [ ] **Order History**: View past orders
- [ ] **Product Reviews**: Add and view product reviews
- [ ] **Search Functionality**: Full-text search with autocomplete (UI ready in header)

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/          # Navigation header with logo, menu, search (ready for future features)
│   │   ├── primary-button/  # Reusable primary button component
│   │   └── button/          # Secondary button component
│   ├── pages/
│   │   ├── products-list/   # Product listing page with API integration
│   │   │   └── product-card/ # Product card component with stock status
│   │   └── cart/            # Shopping cart page with order summary
│   │       └── cart-item/   # Cart item component with remove functionality
│   ├── services/
│   │   └── cart.service.ts  # Cart state management with computed signals
│   ├── models/
│   │   └── products.model.ts # Product interface definition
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

**Current Version**: v0.1.0 (Initial Release)

This project is actively being developed. Features are being added incrementally over the next few days/weeks.

### Recent Updates

- ✅ Professional header with navigation menu
- ✅ Mobile responsive menu
- ✅ Cart functionality with computed totals
- ✅ Product listing from API
- ✅ Loading states

### Coming Soon

- Product detail pages
- Search functionality
- Enhanced cart features
- User authentication

## 🤝 Contributing

This is a personal learning project, but suggestions and feedback are welcome!

## 📝 License

This project is open source and available for learning purposes.

## 👨‍💻 Author

Built with ❤️ using Angular 19

---

**Note**: This project is in active development. Check back regularly for new features!
