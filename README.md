# Pesco - E-Commerce Platform

Pesco is a modern, full-featured e-commerce platform built with React and Vite. It provides a seamless shopping experience with product browsing, cart management, checkout, and order tracking.

## Features

- **Product Browsing**: Browse and search products by category
- **Shopping Cart**: Add/remove items with persistent cart management
- **User Authentication**: Sign up and login functionality
- **Product Details**: Detailed product information with ratings and reviews
- **Checkout**: Secure checkout process
- **Order Management**: Track orders and view order history
- **User Accounts**: Manage user profiles and account settings
- **Wishlist**: Save favorite products
- **Search & Filter**: Advanced search and category filtering
- **Responsive Design**: Mobile-friendly interface with dedicated small screen navigation

## Tech Stack

- **Frontend Framework**: React 18+
- **Build Tool**: Vite
- **State Management**: Redux Toolkit (RTK)
- **Styling**: CSS Modules
- **Development Server**: Vite with HMR (Hot Module Replacement)
- **Linting**: ESLint

## Project Structure

```
src/
├── components/          # Reusable React components
├── Hooks/              # Custom React hooks
├── rtk/                # Redux Toolkit store and slices
├── Utils/              # Utility functions
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd pesco
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Database

The project uses `pesco-data/db.json` for mock data storage. This can be replaced with a backend API as needed.

## Components Overview

- **Header/Footer**: Main layout components
- **Navbar**: Navigation with cart and account access
- **Product**: Product display and details
- **Cart**: Shopping cart management
- **Checkout**: Order completion
- **Auth**: Login and signup functionality
- **Account**: User profile and preferences
- **Orders/OrdersHistory**: Order management
- **Category/CategoryList**: Product categorization
- **Search/SearchBar**: Product search functionality

## License

This project is licensed under the MIT License.

## Contact

For support or inquiries, visit the Customer Service section or contact us through the platform.
