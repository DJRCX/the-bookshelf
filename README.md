<div align="center">

# 📚 The Bookshelf

**Online Bookstore E-Commerce Platform & Admin Analytics Portal**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Radix UI](https://img.shields.io/badge/Radix_UI-Primitives-161618?style=flat-square&logo=radixui)](https://www.radix-ui.com/)
[![Recharts](https://img.shields.io/badge/Recharts-Analytics-22B5BF?style=flat-square)](https://recharts.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

</div>

---

## 📌 Overview

**The Bookshelf** is a premium online bookstore application and web design template. It combines a rich, interactive customer storefront for book lovers with an analytical admin portal for store managers.

Designed with an aesthetic focus on clean typography, accessible Radix UI primitives, dynamic micro-interactions, dark mode support, and interactive financial charts, it serves as a showcase of modern web design and state management.

---

## ✨ Key Features

### 📖 Customer Storefront (`/`)
- **Book Catalogue & Search**: Browse curated books by genre, author, rating, and publication date with real-time text search.
- **Book Detail View**: Full book previews, reviews, author bio, sample chapters, and stock status.
- **Shopping Cart & Checkout**: Interactive slide-out cart drawer, promo code input, order summary, and seamless checkout workflow.
- **Order Success & Tracking**: Confirmation page featuring generated order receipts and estimated delivery tracking.
- **User Authentication**: Clean UI for Customer Login and Registration.

### 📊 Admin Analytics Dashboard (`/admin`)
- **Sales & Revenue Charts**: Visual financial metrics rendered with `Recharts` (revenue over time, genre distribution, top-selling titles).
- **Book Inventory Management**: Add, update, or unpublish books in the catalogue with real-time updates.
- **Order Processing**: Monitor customer orders, update shipping status, and view customer purchase history.

### 🎨 Design & UX Highlights
- **Accessible UI Components**: Built on Radix UI primitives (`@radix-ui/*`) and `shadcn/ui` components.
- **Dark Mode Support**: Seamless light/dark theme switching powered by `next-themes`.
- **Toast Notifications**: Interactive toast alerts powered by `Sonner`.

---

## 🛠 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) |
| **Styling & Icons** | [Tailwind CSS v3](https://tailwindcss.com/), `lucide-react`, `tw-animate-css` |
| **Primitives & UI** | [Radix UI](https://www.radix-ui.com/), [shadcn/ui](https://ui.shadcn.com/) |
| **State & Theme** | [Zustand](https://github.com/pmndrs/zustand), [next-themes](https://github.com/pacocoursey/next-themes) |
| **Visualizations & Motion** | [Recharts](https://recharts.org/), [Framer Motion](https://www.framer.com/motion/), Embla Carousel |
| **Forms & Toasts** | React Hook Form, Zod, [Sonner](https://sonner.emilkowal.ski/) |

---

## 📂 Project Structure

```text
the-bookshelf/
├── app/
│   ├── (customer)/           # Customer storefront (catalogue, book, cart, checkout, login)
│   ├── admin/                # Admin analytics, book management, and order dashboard
│   ├── globals.css           # Global typography and CSS variables
│   └── layout.tsx            # Root layout with theme provider
├── components/
│   ├── admin/                # Chart cards, sales tables, and inventory tools
│   ├── customer/             # Book cards, catalogue grids, hero carousels
│   ├── shared/               # Header, navigation, theme toggle, footer
│   └── ui/                   # Radix / shadcn component primitives
├── data/                     # Sample book database & author metadata
├── services/                 # Data fetching & query handlers
├── stores/                   # Zustand cart, wishlist, and admin stores
├── types/                    # TypeScript interfaces for Book, Order, User
├── public/                   # Book cover graphics & static assets
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `≥ 18.0.0`
- **Package Manager**: `npm`, `pnpm`, or `bun`

### Installation

1. **Clone repository**:
   ```bash
   git clone https://github.com/your-username/the-bookshelf.git
   cd the-bookshelf
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run local dev server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build production bundle**:
   ```bash
   npm run build
   npm run start
   ```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
