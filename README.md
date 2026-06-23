# ShopSphere

A modern e-commerce landing page built with **glassmorphism** and **gradient** design.

![ShopSphere](https://img.shields.io/badge/Theme-Glassmorphism-6366F1)
![Responsive](https://img.shields.io/badge/Responsive-Yes-10B981)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-F97316)

## Features

- **Sticky navbar** with blur background and hover underline animation
- **Hero section** with floating images, gradient buttons, and discount badge
- **Categories** with hover glow and scale animation
- **Featured products** grid with image zoom, card lift, and wishlist
- **Popular products** horizontal slider (Swiper.js)
- **Special offers** banner with live countdown timer
- **Why Choose Us** feature cards
- **Customer testimonials**
- **Newsletter** subscription
- **Shopping cart** slide-in sidebar
- **Login modal** with Google sign-in
- **Profile section** with wishlist and orders
- **Contact form**
- **Footer** with theme switcher (5 accent colors + dark/light mode)
- **Search** with live product filtering
- **Scroll animations** (AOS)
- **Toast notifications** (SweetAlert2)
- **Fully responsive** — desktop, tablet, and mobile

## Folder Structure

```
ShopSphere/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    ├── products/
    ├── banners/
    ├── avatars/
    └── icons/
```

## Getting Started

1. Clone or download the project
2. Open `index.html` in your browser — no build step required
3. Or serve locally:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000`

## Color Palette

| Token      | Value                    |
|------------|--------------------------|
| Background | `#0F172A`                |
| Card       | `rgba(255,255,255,.08)`  |
| Primary    | `#6366F1`                |
| Secondary  | `#8B5CF6`                |
| Accent     | `#06B6D4`                |
| Text       | `#FFFFFF`                |

## Theme Options

- **Accent colors:** Blue, Purple, Green, Pink, Orange
- **Modes:** Dark / Light
- Preferences saved in `localStorage`

## JavaScript Functions

| Function            | Description                    |
|---------------------|--------------------------------|
| `toggleMenu()`      | Mobile hamburger menu          |
| `toggleTheme()`     | Dark/light mode toggle         |
| `changeAccentColor()` | Switch accent color theme    |
| `searchProducts()`  | Live product search            |
| `addToCart()`       | Add product to cart            |
| `removeFromCart()`  | Remove product from cart       |
| `updateQuantity()`  | Increase/decrease cart qty     |
| `toggleWishlist()`  | Add/remove from wishlist       |
| `openLoginModal()`  | Show login popup               |
| `closeLoginModal()` | Hide login popup               |
| `openCart()`        | Open cart sidebar              |
| `closeCart()`       | Close cart sidebar             |

## Libraries (CDN)

- [Font Awesome 6](https://fontawesome.com/) — Icons
- [Swiper.js 11](https://swiperjs.com/) — Product slider
- [AOS](https://michalsnik.github.io/aos/) — Scroll animations
- [SweetAlert2](https://sweetalert2.github.io/) — Popups & toasts
- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)

## Responsive Breakpoints

| Device  | Layout              |
|---------|---------------------|
| Desktop | 4-column products   |
| Tablet  | 2-column layout     |
| Mobile  | Single column + hamburger menu |

## License

MIT — free to use for personal and commercial projects.
