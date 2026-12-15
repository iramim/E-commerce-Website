# E-Commerce Website

A responsive fashion e-commerce frontend built with React and Vite. The website includes a product-focused landing page, category navigation, popular product listings, and routes for shopping categories, the cart, and login/signup.

## Features

- Responsive navigation bar
- Fashion-themed hero section
- Popular product collection
- Men's, women's, and kids' category routes
- Product names, images, and old/new prices
- Cart page route
- Login/signup page route
- Mobile-friendly layout with custom CSS

## Technologies

- React 19
- Vite
- React Router DOM
- JavaScript (ES modules)
- CSS

## Project Structure

```text
src/
├── components/
│   ├── Assets/       # Product images and product data
│   ├── Hero/         # Hero banner component
│   ├── Item/         # Product card component
│   ├── Navbar/       # Navigation component
│   └── Popular/      # Popular products component
├── pages/
│   ├── Shop.jsx
│   ├── ShopCategory.jsx
│   ├── Cart.jsx
│   └── LoginSignup.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Available Routes

| Route | Page |
| --- | --- |
| `/` | Home/shop page |
| `/mens` | Men's category |
| `/womens` | Women's category |
| `/kids` | Kids' category |
| `/cart` | Shopping cart |
| `/login` | Login/signup |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## License

This project is currently without a specified license.
