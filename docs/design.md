# DESIGN DOCUMENT
## The Book Shelf - E-Commerce Platform

**Version:** 1.0  
**Date:** January 2025  
**Status:** Approved for Development

---

## TABLE OF CONTENTS

1. [Design Philosophy](#1-design-philosophy)
2. [Visual Identity System](#2-visual-identity-system)
3. [Typography System](#3-typography-system)
4. [Color Palette](#4-color-palette)
5. [Component Library](#5-component-library)
6. [Page Layouts & Wireframes](#6-page-layouts--wireframes)
7. [Responsive Design Specifications](#7-responsive-design-specifications)
8. [Animation & Interaction Design](#8-animation--interaction-design)
9. [Admin Panel Design](#9-admin-panel-design)
10. [Technical Implementation Guidelines](#10-technical-implementation-guidelines)

---

## 1. DESIGN PHILOSOPHY

### 1.1 Core Principles
- **Minimal & Direct**: Clean interfaces with clear hierarchy, no unnecessary elements
- **Classy & Timeless**: Sophisticated aesthetic that doesn't follow fleeting trends
- **Functional Beauty**: Every design decision serves a purpose
- **Accessibility First**: WCAG AA compliance ensures inclusivity
- **Performance Conscious**: Design choices that enhance loading and interaction speed

### 1.2 Design Language
- **Tone**: Minimal and direct communication
- **Visual Weight**: Balanced use of negative space
- **Consistency**: Unified component patterns across all pages
- **Clarity**: Immediate understanding of functionality

---

## 2. VISUAL IDENTITY SYSTEM

### 2.1 Logo Usage

**Placement:**
- Header: Center-aligned on all pages
- Size: Height 40px (desktop), 32px (mobile)
- Clear space: Minimum 16px on all sides

**Variations:**
- **Primary**: Full logo in softer black (#1A1A1A) on white background
- **Inverse**: White logo on dark backgrounds (if needed)
- **Monochrome**: Single color only (no gradients)

**Behavior:**
- Clickable → navigates to homepage
- Smooth scale animation on hover (scale: 1.02)
- No tagline present

### 2.2 Iconography

**Icon Library**: Lucide React

**Icon Sizes:**
- Small: 16px (inline with text)
- Medium: 20px (buttons, navigation)
- Large: 24px (feature icons, cart badge)
- XL: 32px (hero sections, empty states)

**Icon Style:**
- Stroke width: 1.5px (consistent)
- Rounded caps and joins
- Minimal, geometric forms

**Common Icons:**
- Shopping Cart
- Search
- User/Profile
- Menu (Hamburger)
- Heart (Wishlist)
- Star (Rating)
- Chevron Down/Up
- X (Close)
- Plus/Minus (Quantity)
- Trash (Delete)
- Edit (Pencil)
- Filter
- Grid/List View
- Package (Orders)
- Book (Products)
- Users (Customers)
- BarChart (Analytics)

---

## 3. TYPOGRAPHY SYSTEM

### 3.1 Font Families

**Primary (Headings - Serif):**
```css
font-family: 'Playfair Display', serif;
/* Elegant, literary feel for titles */
```

**Secondary (Body - Sans-Serif):**
```css
font-family: 'Inter', sans-serif;
/* Clean, highly readable for body text */
```

**Fallback Stack:**
```css
/* Serif */
'Playfair Display', 'Merriweather', Georgia, 'Times New Roman', serif

/* Sans-Serif */
'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
```

### 3.2 Type Scale

**Display (Hero Sections):**
```css
.display-xl {
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem; /* 56px */
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.display-lg {
  font-size: 3rem; /* 48px */
  line-height: 1.15;
  font-weight: 700;
}
```

**Headings:**
```css
h1 {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem; /* 40px */
  line-height: 1.2;
  font-weight: 700;
}

h2 {
  font-size: 2rem; /* 32px */
  line-height: 1.25;
  font-weight: 600;
}

h3 {
  font-size: 1.5rem; /* 24px */
  line-height: 1.3;
  font-weight: 600;
}

h4 {
  font-size: 1.25rem; /* 20px */
  line-height: 1.35;
  font-weight: 600;
}

h5 {
  font-size: 1.125rem; /* 18px */
  line-height: 1.4;
  font-weight: 600;
}

h6 {
  font-size: 1rem; /* 16px */
  line-height: 1.4;
  font-weight: 600;
}
```

**Body Text:**
```css
.body-lg {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem; /* 18px */
  line-height: 1.7;
  font-weight: 400;
}

.body {
  font-size: 1rem; /* 16px */
  line-height: 1.6;
  font-weight: 400;
}

.body-sm {
  font-size: 0.875rem; /* 14px */
  line-height: 1.5;
  font-weight: 400;
}

.body-xs {
  font-size: 0.75rem; /* 12px */
  line-height: 1.4;
  font-weight: 400;
}
```

**Special Text:**
```css
.caption {
  font-size: 0.75rem; /* 12px */
  line-height: 1.4;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.overline {
  font-size: 0.75rem;
  line-height: 1.4;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
```

### 3.3 Font Weights
- **Regular**: 400 (body text)
- **Medium**: 500 (captions, buttons)
- **Semibold**: 600 (subheadings, emphasis)
- **Bold**: 700 (headings, strong emphasis)

### 3.4 Text Colors
```css
--text-primary: #1A1A1A;      /* Softer black */
--text-secondary: #4B5563;    /* Gray-600 */
--text-tertiary: #6B7280;     /* Gray-500 */
--text-disabled: #9CA3AF;     /* Gray-400 */
--text-inverse: #FFFFFF;      /* White */
--text-link: #78716C;         /* Warm gray */
--text-link-hover: #57534E;   /* Darker warm gray */
```

---

## 4. COLOR PALETTE

### 4.1 Primary Colors

**Softer Black (Primary):**
```css
--color-primary-900: #1A1A1A;  /* Main text, primary buttons */
--color-primary-800: #2D2D2D;  /* Hover states */
--color-primary-700: #404040;  /* Active states */
--color-primary-600: #525252;  /* Disabled borders */
```

**Warm Gray (Accent/CTA):**
```css
--color-accent-900: #44403C;   /* Stone-800 - Primary CTAs */
--color-accent-800: #57534E;   /* Stone-700 - Hover */
--color-accent-700: #78716C;   /* Stone-600 - Links */
--color-accent-600: #A8A29E;   /* Stone-500 - Secondary */
--color-accent-500: #D6D3D1;   /* Stone-400 - Borders */
--color-accent-400: #E7E5E4;   /* Stone-300 - Light borders */
--color-accent-300: #F5F5F4;   /* Stone-200 - Backgrounds */
--color-accent-200: #FAFAF9;   /* Stone-100 - Subtle backgrounds */
--color-accent-100: #FFFEFC;   /* Stone-50 - Page background */
```

### 4.2 Neutral Grays

```css
--gray-50: #F9FAFB;
--gray-100: #F3F4F6;
--gray-200: #E5E7EB;
--gray-300: #D1D5DB;
--gray-400: #9CA3AF;
--gray-500: #6B7280;
--gray-600: #4B5563;
--gray-700: #374151;
--gray-800: #1F2937;
--gray-900: #111827;
```

### 4.3 Semantic Colors

**Success:**
```css
--color-success-600: #059669;
--color-success-100: #D1FAE5;
```

**Error:**
```css
--color-error-600: #DC2626;
--color-error-100: #FEE2E2;
```

**Warning:**
```css
--color-warning-600: #D97706;
--color-warning-100: #FEF3C7;
```

**Info:**
```css
--color-info-600: #2563EB;
--color-info-100: #DBEAFE;
```

### 4.4 Status Colors

**Stock Status:**
```css
--status-in-stock: #059669;     /* Green */
--status-low-stock: #D97706;    /* Amber */
--status-out-of-stock: #DC2626; /* Red */
```

### 4.5 Application Examples

**Buttons:**
```css
/* Primary Button */
background: var(--color-accent-900);
color: white;

/* Primary Button Hover */
background: var(--color-accent-800);

/* Secondary Button */
background: transparent;
border: 1px solid var(--color-primary-900);
color: var(--color-primary-900);

/* Ghost Button */
background: transparent;
color: var(--color-accent-700);
```

**Links:**
```css
color: var(--color-accent-700);

/* Hover */
color: var(--color-accent-800);
text-decoration: underline;
```

---

## 5. COMPONENT LIBRARY

### 5.1 Button Components

#### Primary Button
```tsx
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'outline';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/* Styles */
.primary {
  background: var(--color-accent-900);
  color: white;
  padding: 12px 24px;
  border-radius: 4px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-accent-800);
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    background: var(--gray-300);
    cursor: not-allowed;
  }
}

/* Sizes */
.sm { padding: 8px 16px; font-size: 0.75rem; }
.md { padding: 12px 24px; font-size: 0.875rem; }
.lg { padding: 16px 32px; font-size: 1rem; }
```

#### Secondary Button
```css
.secondary {
  background: transparent;
  border: 1px solid var(--color-primary-900);
  color: var(--color-primary-900);
  
  &:hover {
    background: var(--color-primary-900);
    color: white;
  }
}
```

#### Ghost Button
```css
.ghost {
  background: transparent;
  color: var(--color-accent-700);
  
  &:hover {
    background: var(--gray-100);
    color: var(--color-accent-900);
  }
}
```

### 5.2 Input Components

#### Text Input
```tsx
interface InputProps {
  label: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/* Styles */
.input-wrapper {
  margin-bottom: 24px;
}

.input-label {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-primary-900);
  margin-bottom: 8px;
}

.input-field {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-accent-400);
  border-radius: 4px;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: var(--color-primary-900);
  background: white;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: var(--color-accent-700);
    box-shadow: 0 0 0 3px rgba(120, 113, 108, 0.1);
  }
  
  &::placeholder {
    color: var(--gray-400);
  }
  
  &:disabled {
    background: var(--gray-100);
    cursor: not-allowed;
  }
}

.input-error {
  border-color: var(--color-error-600);
  
  &:focus {
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
  }
}

.error-message {
  margin-top: 6px;
  font-size: 0.875rem;
  color: var(--color-error-600);
}

.helper-text {
  margin-top: 6px;
  font-size: 0.875rem;
  color: var(--gray-500);
}
```

#### Search Input
```tsx
/* Specialized search input for header */
.search-input {
  width: 100%;
  max-width: 400px;
  padding: 10px 16px 10px 40px;
  border: 1px solid var(--color-accent-400);
  border-radius: 4px;
  background: var(--gray-50);
  
  &:focus {
    background: white;
    border-color: var(--color-accent-700);
  }
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray-400);
}
```

### 5.3 Card Components

#### Book Card (Grid View)
```tsx
interface BookCardProps {
  book: Book;
  viewMode: 'grid' | 'list';
  onAddToCart: (bookId: string) => void;
  onBuyNow: (bookId: string) => void;
  onWishlist: (bookId: string) => void;
  onQuickView: (bookId: string) => void;
}

/* Grid View Styles */
.book-card-grid {
  position: relative;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid var(--gray-200);
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    transform: translateY(-4px);
  }
}

.book-card-image-wrapper {
  position: relative;
  aspect-ratio: 1/1; /* Square */
  overflow: hidden;
  background: var(--gray-100);
}

.book-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
  
  &.secondary {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
  }
}

.book-card:hover .book-card-image.secondary {
  opacity: 1;
}

.stock-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  
  &.in-stock {
    background: var(--color-success-100);
    color: var(--color-success-600);
  }
  
  &.low-stock {
    background: var(--color-warning-100);
    color: var(--color-warning-600);
  }
  
  &.out-of-stock {
    background: var(--color-error-100);
    color: var(--color-error-600);
  }
}

.wishlist-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: white;
  border: 1px solid var(--gray-200);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-error-100);
    border-color: var(--color-error-600);
  }
  
  &.active {
    background: var(--color-error-100);
    color: var(--color-error-600);
  }
}

.quick-view-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.book-card:hover .quick-view-overlay {
  opacity: 1;
}

.quick-view-button {
  padding: 10px 20px;
  background: white;
  color: var(--color-primary-900);
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
}

.book-card-content {
  padding: 16px;
}

.book-card-title {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-primary-900);
  margin-bottom: 4px;
  line-height: 1.4;
  
  /* Truncate after 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-card-author {
  font-size: 0.875rem;
  color: var(--gray-600);
  margin-bottom: 8px;
}

.book-card-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
}

.rating-star {
  width: 16px;
  height: 16px;
  color: var(--color-accent-700);
}

.rating-count {
  font-size: 0.75rem;
  color: var(--gray-500);
  margin-left: 4px;
}

.book-card-price {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-primary-900);
  margin-bottom: 12px;
}

.book-card-actions {
  display: flex;
  gap: 8px;
}

.btn-add-to-cart {
  flex: 1;
  padding: 10px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-accent-800);
  }
}

.btn-buy-now {
  flex: 1;
  padding: 10px;
  background: transparent;
  color: var(--color-primary-900);
  border: 1px solid var(--color-primary-900);
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-primary-900);
    color: white;
  }
}
```

#### Book Card (List View)
```css
.book-card-list {
  display: grid;
  grid-template-columns: 200px 1fr auto;
  gap: 24px;
  padding: 24px;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }
}

.book-card-list-image {
  aspect-ratio: 1/1;
  border-radius: 4px;
  overflow: hidden;
}

.book-card-list-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.book-card-list-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-end;
  justify-content: space-between;
}
```

### 5.4 Navigation Components

#### Header (Sticky)
```tsx
interface HeaderProps {
  cartItemCount: number;
  isLoggedIn: boolean;
  searchQuery: string;
  onSearch: (query: string) => void;
}

/* Styles */
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: white;
  border-bottom: 1px solid var(--gray-200);
  transition: all 0.3s ease;
  
  &.scrolled {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 16px 24px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.hamburger-menu {
  display: none;
  width: 24px;
  height: 24px;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
}

.header-center {
  display: flex;
  justify-content: center;
}

.logo {
  height: 40px;
  width: auto;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.02);
  }
}

.header-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 24px;
}

.header-search {
  flex: 0 1 400px;
  position: relative;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-primary-900);
  text-decoration: none;
  position: relative;
  padding: 4px 0;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--color-accent-700);
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
}

.category-dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
  min-width: 200px;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: all 0.2s ease;
}

.category-dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  padding: 12px 16px;
  color: var(--color-primary-900);
  text-decoration: none;
  font-size: 0.875rem;
  display: block;
  transition: background 0.2s ease;
  
  &:hover {
    background: var(--gray-50);
  }
}

.cart-icon-wrapper {
  position: relative;
  cursor: pointer;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  background: var(--color-accent-900);
  color: white;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-menu {
  position: relative;
}
```

#### Bottom Navigation (Mobile)
```tsx
/* Styles */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid var(--gray-200);
  padding: 8px 0;
  z-index: 1000;
  display: none;
  
  @media (max-width: 768px) {
    display: block;
  }
}

.bottom-nav-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  max-width: 600px;
  margin: 0 auto;
  padding: 0 16px;
}

.bottom-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px;
  color: var(--gray-600);
  text-decoration: none;
  transition: color 0.2s ease;
  
  &.active {
    color: var(--color-accent-900);
  }
}

.bottom-nav-icon {
  width: 24px;
  height: 24px;
}

.bottom-nav-label {
  font-size: 0.75rem;
  font-weight: 500;
}
```

### 5.5 Filter Components

#### Filter Sidebar
```tsx
interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

/* Styles */
.filter-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 320px;
  background: white;
  z-index: 1100;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  overflow-y: auto;
  
  &.open {
    transform: translateX(0);
  }
}

.filter-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1099;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  
  &.open {
    opacity: 1;
    visibility: visible;
  }
}

.filter-header {
  padding: 24px;
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.filter-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
}

.filter-close {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.filter-body {
  padding: 24px;
}

.filter-section {
  margin-bottom: 32px;
}

.filter-section-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.filter-section-content {
  transition: all 0.3s ease;
  
  &.collapsed {
    max-height: 0;
    overflow: hidden;
  }
}

.price-range-slider {
  margin: 24px 0;
}

.category-checkbox {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  cursor: pointer;
}

.checkbox-input {
  width: 20px;
  height: 20px;
  border: 2px solid var(--gray-300);
  border-radius: 4px;
  cursor: pointer;
  
  &:checked {
    background: var(--color-accent-900);
    border-color: var(--color-accent-900);
  }
}

.checkbox-label {
  font-size: 0.875rem;
  color: var(--color-primary-900);
}

.filter-footer {
  padding: 24px;
  border-top: 1px solid var(--gray-200);
  display: flex;
  gap: 12px;
}

.btn-apply-filters {
  flex: 1;
  padding: 12px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
}

.btn-clear-filters {
  flex: 1;
  padding: 12px;
  background: transparent;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
}
```

### 5.6 Modal Components

#### Quick View Modal
```tsx
interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
}

/* Styles */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  
  &.open {
    opacity: 1;
    visibility: visible;
  }
}

.modal-content {
  background: white;
  border-radius: 8px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  transform: scale(0.95) translateY(20px);
  transition: transform 0.3s ease;
  
  .modal-overlay.open & {
    transform: scale(1) translateY(0);
  }
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border: none;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.modal-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  padding: 48px;
}

.modal-image-wrapper {
  aspect-ratio: 1/1;
  border-radius: 8px;
  overflow: hidden;
  background: var(--gray-100);
}

.modal-info h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.modal-author {
  font-size: 1.125rem;
  color: var(--gray-600);
  margin-bottom: 16px;
}

.modal-price {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-primary-900);
  margin-bottom: 24px;
}

.modal-description {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--gray-700);
  margin-bottom: 32px;
}

.modal-actions {
  display: flex;
  gap: 16px;
}
```

### 5.7 Toast Notification
```tsx
interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose: () => void;
}

/* Styles */
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1500;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toast {
  min-width: 320px;
  max-width: 480px;
  padding: 16px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: flex-start;
  gap: 12px;
  animation: slideIn 0.3s ease;
  
  &.success {
    border-left: 4px solid var(--color-success-600);
  }
  
  &.error {
    border-left: 4px solid var(--color-error-600);
  }
  
  &.warning {
    border-left: 4px solid var(--color-warning-600);
  }
  
  &.info {
    border-left: 4px solid var(--color-info-600);
  }
}

.toast-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.toast-content {
  flex: 1;
}

.toast-message {
  font-size: 0.875rem;
  color: var(--color-primary-900);
  line-height: 1.5;
}

.toast-close {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--gray-400);
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}
```

### 5.8 Skeleton Loading
```tsx
/* Book Card Skeleton */
.book-card-skeleton {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--gray-200);
}

.skeleton-image {
  aspect-ratio: 1/1;
  background: linear-gradient(
    90deg,
    var(--gray-200) 25%,
    var(--gray-300) 50%,
    var(--gray-200) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.skeleton-content {
  padding: 16px;
}

.skeleton-title {
  height: 20px;
  width: 80%;
  background: var(--gray-200);
  border-radius: 4px;
  margin-bottom: 8px;
  animation: shimmer 1.5s infinite;
}

.skeleton-author {
  height: 16px;
  width: 60%;
  background: var(--gray-200);
  border-radius: 4px;
  margin-bottom: 12px;
  animation: shimmer 1.5s infinite;
}

.skeleton-price {
  height: 24px;
  width: 40%;
  background: var(--gray-200);
  border-radius: 4px;
  margin-bottom: 12px;
  animation: shimmer 1.5s infinite;
}

.skeleton-buttons {
  display: flex;
  gap: 8px;
}

.skeleton-button {
  flex: 1;
  height: 40px;
  background: var(--gray-200);
  border-radius: 4px;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

---

## 6. PAGE LAYOUTS & WIREFRAMES

### 6.1 Homepage

#### Hero Section - Banner Carousel
```tsx
/* Layout Structure */
.hero-section {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
  background: var(--gray-100);
}

.hero-carousel {
  width: 100%;
  height: 100%;
}

.hero-slide {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 0 80px;
  gap: 80px;
}

.hero-content {
  max-width: 600px;
}

.hero-badge {
  display: inline-block;
  padding: 8px 16px;
  background: var(--color-accent-900);
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-radius: 4px;
  margin-bottom: 24px;
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 16px;
  color: var(--color-primary-900);
}

.hero-subtitle {
  font-size: 1.125rem;
  color: var(--gray-600);
  line-height: 1.7;
  margin-bottom: 32px;
}

.hero-cta {
  display: inline-flex;
  gap: 16px;
}

.hero-image {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-image img {
  max-height: 500px;
  object-fit: contain;
}

/* Banner Types */
/* 1. Featured Book Banner */
/* - Large book cover image */
/* - Title, author, price */
/* - "Shop Now" CTA */

/* 2. Offer Banner */
/* - Promotional text */
/* - Discount percentage */
/* - "View Offers" CTA */

/* 3. Category Banner */
/* - Category imagery */
/* - Category name */
/* - "Explore" CTA */

/* Carousel Controls */
.carousel-dots {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.carousel-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--gray-300);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.active {
    background: var(--color-accent-900);
    width: 32px;
    border-radius: 6px;
  }
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: white;
  border: 1px solid var(--gray-200);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--gray-50);
  }
  
  &.prev { left: 24px; }
  &.next { right: 24px; }
}
```

#### Featured Books Section
```tsx
.section-featured {
  padding: 80px 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 48px;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 600;
  color: var(--color-primary-900);
}

.section-link {
  font-size: 0.875rem;
  color: var(--color-accent-700);
  text-decoration: none;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    color: var(--color-accent-900);
  }
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

@media (max-width: 1024px) {
  .books-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .books-grid {
    grid-template-columns: 1fr;
  }
}
```

#### New Arrivals Section
```tsx
/* Similar structure to Featured Books */
/* With "New" badge on book cards */
```

#### Best Sellers Section
```tsx
/* Similar structure */
/* With ranking numbers or "Bestseller" badge */
```

### 6.2 Catalogue Page

```tsx
.catalogue-page {
  min-height: 100vh;
  padding-top: 24px;
  padding-bottom: 24px;
}

.catalogue-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
}

.catalogue-header {
  grid-column: 1 / -1;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.catalogue-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 600;
}

.catalogue-results-count {
  font-size: 0.875rem;
  color: var(--gray-600);
}

.catalogue-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.view-toggle {
  display: flex;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  overflow: hidden;
}

.view-btn {
  padding: 8px 12px;
  border: none;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &.active {
    background: var(--color-accent-900);
    color: white;
  }
}

.sort-dropdown {
  padding: 8px 16px;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  background: white;
  font-size: 0.875rem;
  cursor: pointer;
}

.mobile-filter-toggle {
  display: none;
  padding: 8px 16px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
}

/* Desktop: Sidebar visible */
/* Mobile: Slide-over sidebar */
```

### 6.3 Book Details Page

```tsx
.book-details-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 24px;
}

.book-details-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  margin-bottom: 80px;
}

.book-details-gallery {
  position: sticky;
  top: 100px;
}

.book-details-main-image {
  aspect-ratio: 1/1;
  border-radius: 8px;
  overflow: hidden;
  background: var(--gray-100);
  margin-bottom: 16px;
}

.book-details-thumbnails {
  display: flex;
  gap: 12px;
}

.thumbnail {
  width: 80px;
  height: 80px;
  border-radius: 4px;
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  
  &.active {
    border-color: var(--color-accent-900);
  }
}

.book-details-info h1 {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.book-details-author {
  font-size: 1.25rem;
  color: var(--gray-600);
  margin-bottom: 16px;
}

.book-details-rating {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.book-details-price {
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-primary-900);
  margin-bottom: 24px;
}

.book-details-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 24px 0;
  border-top: 1px solid var(--gray-200);
  border-bottom: 1px solid var(--gray-200);
  margin-bottom: 32px;
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meta-label {
  font-size: 0.75rem;
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.meta-value {
  font-size: 0.875rem;
  color: var(--color-primary-900);
  font-weight: 500;
}

.book-details-description {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--gray-700);
  margin-bottom: 40px;
}

.book-details-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 40px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  overflow: hidden;
}

.qty-btn {
  width: 48px;
  height: 48px;
  border: none;
  background: var(--gray-50);
  cursor: pointer;
  font-size: 1.25rem;
  transition: background 0.2s ease;
  
  &:hover {
    background: var(--gray-100);
  }
}

.qty-input {
  width: 60px;
  height: 48px;
  border: none;
  text-align: center;
  font-size: 1rem;
  font-weight: 600;
}

.btn-add-to-cart-large {
  flex: 1;
  padding: 16px 32px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-accent-800);
  }
}

.btn-buy-now-large {
  flex: 1;
  padding: 16px 32px;
  background: transparent;
  border: 2px solid var(--color-primary-900);
  color: var(--color-primary-900);
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-primary-900);
    color: white;
  }
}

/* Related Books Section */
.related-books {
  padding-top: 80px;
  border-top: 1px solid var(--gray-200);
}

.related-books-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 40px;
}
```

### 6.4 Cart Page

```tsx
.cart-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
  min-height: 60vh;
}

.cart-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 40px;
}

.cart-container {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 40px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.cart-item {
  display: grid;
  grid-template-columns: 120px 1fr auto;
  gap: 24px;
  padding: 24px;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
}

.cart-item-image {
  aspect-ratio: 1/1;
  border-radius: 4px;
  overflow: hidden;
  background: var(--gray-100);
}

.cart-item-details h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 4px;
}

.cart-item-author {
  font-size: 0.875rem;
  color: var(--gray-600);
  margin-bottom: 8px;
}

.cart-item-price {
  font-weight: 600;
  color: var(--color-primary-900);
}

.cart-item-quantity {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}

.cart-item-subtotal {
  text-align: right;
}

.cart-item-subtotal-amount {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primary-900);
  margin-bottom: 8px;
}

.btn-remove-item {
  font-size: 0.875rem;
  color: var(--color-error-600);
  background: transparent;
  border: none;
  cursor: pointer;
  text-decoration: underline;
}

/* Cart Summary */
.cart-summary {
  position: sticky;
  top: 100px;
  padding: 32px;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
  height: fit-content;
}

.cart-summary-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 24px;
}

.cart-summary-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--gray-200);
  font-size: 0.875rem;
}

.cart-summary-row.total {
  border-bottom: none;
  border-top: 2px solid var(--gray-300);
  margin-top: 8px;
  padding-top: 16px;
  font-size: 1.125rem;
  font-weight: 600;
}

.cart-summary-cta {
  margin-top: 24px;
}

.btn-checkout {
  width: 100%;
  padding: 16px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-accent-800);
  }
}

.btn-continue-shopping {
  width: 100%;
  padding: 16px;
  background: transparent;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: 12px;
}

/* Empty Cart State */
.empty-cart {
  text-align: center;
  padding: 80px 24px;
}

.empty-cart-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 24px;
  color: var(--gray-300);
}

.empty-cart-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.empty-cart-text {
  font-size: 1rem;
  color: var(--gray-600);
  margin-bottom: 32px;
}
```

### 6.5 Checkout Page

```tsx
.checkout-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 24px;
}

.checkout-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 40px;
}

.checkout-container {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 40px;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.checkout-section {
  padding: 32px;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
}

.checkout-section-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--gray-200);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

/* Order Review Section */
.order-review {
  position: sticky;
  top: 100px;
}

.order-review-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
  max-height: 300px;
  overflow-y: auto;
}

.order-review-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: var(--gray-50);
  border-radius: 4px;
}

.order-review-item-image {
  width: 60px;
  height: 60px;
  border-radius: 4px;
  overflow: hidden;
}

.order-review-item-details {
  flex: 1;
}

.order-review-item-title {
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 4px;
}

.order-review-item-qty {
  font-size: 0.75rem;
  color: var(--gray-600);
}

.order-review-item-price {
  font-weight: 600;
  font-size: 0.875rem;
}

/* Payment Methods */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid var(--gray-200);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &.selected {
    border-color: var(--color-accent-900);
    background: var(--color-accent-50);
  }
}

.payment-method-radio {
  width: 20px;
  height: 20px;
}

.payment-method-label {
  flex: 1;
  font-weight: 500;
}

.btn-place-order {
  width: 100%;
  padding: 18px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--color-accent-800);
  }
  
  &:disabled {
    background: var(--gray-300);
    cursor: not-allowed;
  }
}
```

---

## 7. RESPONSIVE DESIGN SPECIFICATIONS

### 7.1 Breakpoints

```typescript
const breakpoints = {
  mobile: '320px',
  mobileSM: '480px',
  tablet: '768px',
  laptop: '1024px',
  desktop: '1280px',
  desktopXL: '1440px',
};

/* Tailwind Config */
module.exports = {
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
  },
};
```

### 7.2 Grid Adaptations

**Desktop (1280px+):**
- Books grid: 4 columns
- Max container width: 1400px
- Sidebar filters: Always visible (280px)
- Horizontal spacing: 80px

**Laptop (1024px - 1279px):**
- Books grid: 3 columns
- Max container width: 1000px
- Sidebar filters: Always visible (240px)
- Horizontal spacing: 60px

**Tablet (768px - 1023px):**
- Books grid: 2 columns
- Max container width: 720px
- Sidebar filters: Slide-over (toggle)
- Horizontal spacing: 40px
- Bottom navigation: Visible

**Mobile (480px - 767px):**
- Books grid: 2 columns
- Max container width: 100%
- Sidebar filters: Slide-over (full width)
- Horizontal spacing: 24px
- Bottom navigation: Visible
- Hero height: 400px

**Mobile Small (< 480px):**
- Books grid: 1 column
- Horizontal spacing: 16px
- Hero height: 350px
- Font sizes: Slightly reduced

### 7.3 Component Adaptations

**Header:**
```css
/* Desktop */
.header { padding: 16px 24px; }
.header-container { grid-template-columns: 1fr auto 1fr; }
.header-search { display: block; }
.hamburger-menu { display: none; }

/* Tablet */
.header { padding: 12px 20px; }
.header-search { max-width: 250px; }

/* Mobile */
.header { padding: 12px 16px; }
.header-search { display: none; } /* Or move to search page */
.hamburger-menu { display: block; }
```

**Book Card:**
```css
/* Desktop Grid */
.book-card-grid { /* Standard grid view */ }

/* Mobile Grid */
@media (max-width: 768px) {
  .book-card-grid {
    /* Smaller images, compact info */
  }
  
  .book-card-image-wrapper {
    aspect-ratio: 1/1;
  }
  
  .book-card-content {
    padding: 12px;
  }
  
  .book-card-title {
    font-size: 0.875rem;
  }
}

/* List View Mobile */
@media (max-width: 768px) {
  .book-card-list {
    grid-template-columns: 100px 1fr;
    gap: 16px;
    padding: 16px;
  }
}
```

**Filter Sidebar:**
```css
/* Desktop */
.filter-sidebar {
  position: static;
  width: 280px;
  transform: none;
  box-shadow: none;
}

/* Mobile */
@media (max-width: 768px) {
  .filter-sidebar {
    position: fixed;
    width: 100%;
    max-width: 400px;
  }
}
```

### 7.4 Typography Scaling

```css
/* Mobile First Approach */
h1 {
  font-size: 2rem; /* 32px mobile */
}

@media (min-width: 768px) {
  h1 {
    font-size: 2.5rem; /* 40px tablet */
  }
}

@media (min-width: 1024px) {
  h1 {
    font-size: 3rem; /* 48px desktop */
  }
}

/* Hero Title */
.hero-title {
  font-size: 2rem; /* Mobile */
}

@media (min-width: 768px) {
  .hero-title {
    font-size: 3rem; /* Tablet */
  }
}

@media (min-width: 1024px) {
  .hero-title {
    font-size: 3.5rem; /* Desktop */
  }
}
```

### 7.5 Touch Targets

```css
/* Minimum touch target: 44x44px */
.btn {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 24px;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .btn {
    min-height: 48px;
    padding: 14px 28px;
  }
  
  .nav-link {
    padding: 12px 16px;
  }
  
  input, select, textarea {
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
```

---

## 8. ANIMATION & INTERACTION DESIGN

### 8.1 Animation Library

**Primary Tool**: Motion (formerly Framer Motion)

```typescript
import { motion, AnimatePresence } from 'framer-motion';
```

### 8.2 Page Transitions

```typescript
// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// Usage in layout
<motion.div
  initial="initial"
  animate="animate"
  exit="exit"
  variants={pageVariants}
>
  {children}
</motion.div>
```

### 8.3 Component Animations

#### Book Card Hover
```typescript
const bookCardVariants = {
  rest: {
    y: 0,
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  hover: {
    y: -4,
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

<motion.div
  variants={bookCardVariants}
  whileHover="hover"
  className="book-card"
>
  {/* Card content */}
</motion.div>
```

#### Add to Cart Animation
```typescript
// Cart badge bounce
const cartBadgeVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.3, 1],
    transition: {
      duration: 0.4,
      ease: 'easeInOut',
    },
  },
};

// Toast slide in
const toastVariants = {
  initial: {
    x: '100%',
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
};
```

#### Filter Sidebar
```typescript
const sidebarVariants = {
  closed: {
    x: '-100%',
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
  open: {
    x: 0,
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
};

const overlayVariants = {
  closed: {
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.2,
    },
  },
};
```

#### Image Hover (Second Image)
```typescript
const imageVariants = {
  rest: { opacity: 1 },
  hover: { opacity: 0 },
};

const secondaryImageVariants = {
  rest: { opacity: 0 },
  hover: { opacity: 1 },
};

<motion.div
  className="book-card-image-wrapper"
  whileHover="hover"
  initial="rest"
>
  <motion.img
    variants={imageVariants}
    className="primary"
  />
  <motion.img
    variants={secondaryImageVariants}
    className="secondary"
  />
</motion.div>
```

### 8.4 Micro-interactions

#### Button Press
```typescript
const buttonPressVariants = {
  rest: { scale: 1 },
  press: { scale: 0.98 },
};

<motion.button
  variants={buttonPressVariants}
  whileTap="press"
>
  Add to Cart
</motion.button>
```

#### Quantity Selector
```typescript
const quantityVariants = {
  tap: { scale: 0.9 },
};

<motion.button
  variants={quantityVariants}
  whileTap="tap"
  onClick={decrement}
>
  -
</motion.button>
```

#### Wishlist Heart
```typescript
const heartVariants = {
  initial: { scale: 1 },
  tap: { scale: 1.3 },
};

<motion.button
  variants={heartVariants}
  whileTap="tap"
  onClick={toggleWishlist}
  className={isWishlisted ? 'active' : ''}
>
  <HeartIcon />
</motion.button>
```

### 8.5 Loading States

#### Skeleton Shimmer
```typescript
// Already defined in CSS (Section 5.8)
// Animation: shimmer 1.5s infinite
```

#### Page Loading
```typescript
const loadingVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

<AnimatePresence>
  {isLoading && (
    <motion.div
      variants={loadingVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page-loader"
    >
      <LoadingSpinner />
    </motion.div>
  )}
</AnimatePresence>
```

#### Button Loading
```typescript
const spinnerVariants = {
  rotate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

<motion.div
  variants={spinnerVariants}
  animate="rotate"
  className="button-spinner"
/>
```

### 8.6 Scroll Animations

#### Fade In on Scroll
```typescript
const fadeInVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-100px' }}
  variants={fadeInVariants}
>
  {/* Content */}
</motion.div>
```

#### Stagger Children
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {books.map((book) => (
    <motion.div key={book.id} variants={itemVariants}>
      <BookCard book={book} />
    </motion.div>
  ))}
</motion.div>
```

### 8.7 Animation Performance

**Best Practices:**
1. Use `transform` and `opacity` for animations (GPU accelerated)
2. Avoid animating `width`, `height`, `top`, `left`
3. Use `will-change` sparingly
4. Implement `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

```typescript
// Respect user preferences
const shouldReduceMotion = useReducedMotion();

const variants = shouldReduceMotion
  ? { initial: {}, animate: {} }
  : {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
    };
```

---

## 9. ADMIN PANEL DESIGN

### 9.1 Admin Layout

```tsx
.admin-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
  background: var(--gray-50);
}

/* Sidebar Navigation */
.admin-sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 260px;
  background: white;
  border-right: 1px solid var(--gray-200);
  padding: 24px 0;
  overflow-y: auto;
  z-index: 100;
}

.admin-sidebar-header {
  padding: 0 24px 24px;
  border-bottom: 1px solid var(--gray-200);
}

.admin-logo {
  height: 32px;
}

.admin-nav {
  padding: 24px 0;
}

.admin-nav-section {
  margin-bottom: 32px;
}

.admin-nav-title {
  padding: 0 24px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gray-500);
  margin-bottom: 12px;
}

.admin-nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  color: var(--gray-700);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  
  &:hover {
    background: var(--gray-50);
    color: var(--color-primary-900);
  }
  
  &.active {
    background: var(--color-accent-50);
    color: var(--color-accent-900);
    border-left-color: var(--color-accent-900);
  }
}

.admin-nav-icon {
  width: 20px;
  height: 20px;
}

.admin-sidebar-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px;
  border-top: 1px solid var(--gray-200);
}

.btn-logout {
  width: 100%;
  padding: 12px;
  background: transparent;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* Main Content Area */
.admin-main {
  margin-left: 260px;
  min-height: 100vh;
}

.admin-header {
  position: sticky;
  top: 0;
  background: white;
  border-bottom: 1px solid var(--gray-200);
  padding: 20px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 50;
}

.admin-header-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
}

.admin-header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.admin-content {
  padding: 32px;
}
```

### 9.2 Dashboard

```tsx
.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

@media (max-width: 1200px) {
  .dashboard-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .dashboard-stats {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  background: white;
  padding: 24px;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
}

.stat-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.stat-card-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: var(--color-accent-100);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent-900);
}

.stat-card-value {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-primary-900);
  margin-bottom: 4px;
}

.stat-card-label {
  font-size: 0.875rem;
  color: var(--gray-600);
}

.stat-card-change {
  font-size: 0.75rem;
  font-weight: 600;
  margin-top: 8px;
  
  &.positive {
    color: var(--color-success-600);
  }
  
  &.negative {
    color: var(--color-error-600);
  }
}

/* Low Stock Alert Badge */
.low-stock-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 8px;
  background: var(--color-warning-100);
  color: var(--color-warning-600);
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 4px;
}

/* Revenue Chart */
.dashboard-chart {
  background: white;
  padding: 32px;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  margin-bottom: 40px;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.chart-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
}

.chart-period-selector {
  display: flex;
  gap: 8px;
}

.period-btn {
  padding: 8px 16px;
  border: 1px solid var(--gray-300);
  background: white;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  
  &.active {
    background: var(--color-accent-900);
    color: white;
    border-color: var(--color-accent-900);
  }
}

/* Recent Orders Table */
.recent-orders {
  background: white;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  overflow: hidden;
}

.recent-orders-header {
  padding: 24px 32px;
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.recent-orders-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
}

.btn-view-all {
  font-size: 0.875rem;
  color: var(--color-accent-700);
  font-weight: 500;
  text-decoration: none;
}
```

### 9.3 Data Tables

```tsx
.data-table-container {
  background: white;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  overflow: hidden;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table-header {
  background: var(--gray-50);
  border-bottom: 1px solid var(--gray-200);
}

.data-table-header-cell {
  padding: 16px 24px;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gray-600);
  cursor: pointer;
  user-select: none;
  
  &.sortable:hover {
    color: var(--color-primary-900);
  }
}

.data-table-row {
  border-bottom: 1px solid var(--gray-200);
  transition: background 0.2s ease;
  
  &:hover {
    background: var(--gray-50);
  }
  
  &:last-child {
    border-bottom: none;
  }
}

.data-table-cell {
  padding: 16px 24px;
  font-size: 0.875rem;
  color: var(--color-primary-900);
  vertical-align: middle;
}

/* Inline Editing */
.inline-edit-input {
  padding: 8px 12px;
  border: 1px solid var(--color-accent-700);
  border-radius: 4px;
  font-size: 0.875rem;
  width: 100%;
  max-width: 150px;
}

.inline-edit-actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.btn-save-edit {
  padding: 6px 12px;
  background: var(--color-success-600);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
}

.btn-cancel-edit {
  padding: 6px 12px;
  background: var(--gray-300);
  color: var(--gray-700);
  border: none;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
}

/* Table Actions */
.action-buttons {
  display: flex;
  gap: 8px;
}

.btn-action {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  
  &.edit {
    background: var(--color-info-100);
    color: var(--color-info-600);
    
    &:hover {
      background: var(--color-info-600);
      color: white;
    }
  }
  
  &.delete {
    background: var(--color-error-100);
    color: var(--color-error-600);
    
    &:hover {
      background: var(--color-error-600);
      color: white;
    }
  }
}

/* Pagination */
.table-pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 32px;
  border-top: 1px solid var(--gray-200);
}

.pagination-info {
  font-size: 0.875rem;
  color: var(--gray-600);
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-pagination {
  padding: 8px 16px;
  border: 1px solid var(--gray-300);
  background: white;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  
  &:hover:not(:disabled) {
    background: var(--gray-50);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  &.active {
    background: var(--color-accent-900);
    color: white;
    border-color: var(--color-accent-900);
  }
}
```

### 9.4 Book Form

```tsx
.book-form {
  max-width: 800px;
  background: white;
  padding: 40px;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
}

.book-form-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--gray-200);
}

.book-form-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.book-form-subtitle {
  font-size: 0.875rem;
  color: var(--gray-600);
}

.form-section {
  margin-bottom: 40px;
}

.form-section-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 24px;
  color: var(--color-primary-900);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.form-group-full {
  grid-column: 1 / -1;
}

/* Image Upload Preview */
.image-upload-wrapper {
  margin-bottom: 16px;
}

.image-preview {
  width: 200px;
  height: 200px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--gray-100);
  margin-bottom: 12px;
  border: 2px dashed var(--gray-300);
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-upload-input {
  display: none;
}

.btn-upload-image {
  padding: 10px 20px;
  background: var(--gray-100);
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

/* Checkbox Group */
.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.checkbox-input {
  width: 20px;
  height: 20px;
  border: 2px solid var(--gray-300);
  border-radius: 4px;
  cursor: pointer;
  
  &:checked {
    background: var(--color-accent-900);
    border-color: var(--color-accent-900);
  }
}

.checkbox-label {
  font-size: 0.875rem;
  color: var(--color-primary-900);
}

/* Form Actions */
.form-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  padding-top: 32px;
  border-top: 1px solid var(--gray-200);
}

.btn-save {
  padding: 12px 32px;
  background: var(--color-accent-900);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-cancel {
  padding: 12px 32px;
  background: white;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}
```

### 9.5 Order Details

```tsx
.order-details-container {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 32px;
}

.order-info-card {
  background: white;
  padding: 32px;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  margin-bottom: 24px;
}

.order-info-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--gray-200);
}

.order-number {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
}

.order-status {
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  
  &.pending {
    background: var(--color-warning-100);
    color: var(--color-warning-600);
  }
  
  &.processing {
    background: var(--color-info-100);
    color: var(--color-info-600);
  }
  
  &.shipped {
    background: var(--color-success-100);
    color: var(--color-success-600);
  }
  
  &.delivered {
    background: var(--gray-200);
    color: var(--gray-700);
  }
  
  &.cancelled {
    background: var(--color-error-100);
    color: var(--color-error-600);
  }
}

.status-update-select {
  padding: 10px 16px;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;
}

.order-section-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.customer-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.info-group {
  margin-bottom: 16px;
}

.info-label {
  font-size: 0.75rem;
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 4px;
}

.info-value {
  font-size: 0.875rem;
  color: var(--color-primary-900);
  font-weight: 500;
}

.order-items-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-item {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 16px;
  padding: 16px;
  background: var(--gray-50);
  border-radius: 4px;
}

.order-item-image {
  width: 80px;
  height: 80px;
  border-radius: 4px;
  overflow: hidden;
  background: var(--gray-200);
}

.order-item-details h4 {
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 4px;
}

.order-item-meta {
  font-size: 0.75rem;
  color: var(--gray-600);
}

.order-item-price {
  text-align: right;
}

.order-item-unit-price {
  font-size: 0.875rem;
  color: var(--gray-600);
  margin-bottom: 4px;
}

.order-item-total {
  font-weight: 600;
  font-size: 1rem;
  color: var(--color-primary-900);
}

.order-summary-card {
  position: sticky;
  top: 100px;
  background: white;
  padding: 32px;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  height: fit-content;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--gray-200);
  font-size: 0.875rem;
}

.summary-row.total {
  border-bottom: none;
  border-top: 2px solid var(--gray-300);
  margin-top: 8px;
  padding-top: 16px;
  font-size: 1.125rem;
  font-weight: 600;
}

.btn-print-order {
  width: 100%;
  padding: 12px;
  background: white;
  border: 1px solid var(--gray-300);
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
```

---

## 10. TECHNICAL IMPLEMENTATION GUIDELINES

### 10.1 State Management (Zustand)

```typescript
// stores/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  bookId: string;
  quantity: number;
  addedAt: string;
}

interface CartState {
  items: CartItem[];
  addItem: (bookId: string, quantity?: number) => void;
  removeItem: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: (books: Book[]) => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (bookId, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.bookId === bookId);
          
          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.bookId === bookId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          
          return {
            items: [...state.items, { bookId, quantity, addedAt: new Date().toISOString() }],
          };
        });
      },
      
      removeItem: (bookId) => {
        set((state) => ({
          items: state.items.filter(item => item.bookId !== bookId),
        }));
      },
      
      updateQuantity: (bookId, quantity) => {
        if (quantity < 1) {
          get().removeItem(bookId);
          return;
        }
        
        set((state) => ({
          items: state.items.map(item =>
            item.bookId === bookId ? { ...item, quantity } : item
          ),
        }));
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: (books) => {
        const { items } = get();
        return items.reduce((total, item) => {
          const book = books.find(b => b.id === item.bookId);
          return total + (book?.price || 0) * item.quantity;
        }, 0);
      },
    }),
    {
      name: 'thebookshelf-cart',
    }
  )
);

// stores/authStore.ts
interface AuthState {
  user: Customer | null;
  isAdmin: boolean;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  adminLogin: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAdmin: false,
      isLoggedIn: false,
      
      login: async (email, password) => {
        // Implementation
      },
      
      register: async (data) => {
        // Implementation
      },
      
      adminLogin: async (username, password) => {
        // Implementation
      },
      
      logout: () => {
        set({ user: null, isAdmin: false, isLoggedIn: false });
      },
    }),
    {
      name: 'thebookshelf-auth',
    }
  )
);
```

### 10.2 Image Optimization

```typescript
// next.config.js
module.exports = {
  images: {
    domains: [
      'images.unsplash.com',
      'placehold.co',
      // Add other external domains
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

// Usage in components
import Image from 'next/image';

<Image
  src={book.coverImageUrl}
  alt={book.title}
  width={400}
  height={400}
  className="book-card-image"
  priority={index < 4} // Prioritize above-fold images
  placeholder="blur"
  blurDataURL="image/jpeg;base64,/9j/4AAQSkZJRg..." // Low-res placeholder
/>
```

### 10.3 Form Validation

```typescript
// lib/validators.ts
import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title must be less than 200 characters'),
  author: z.string()
    .min(3, 'Author must be at least 3 characters'),
  price: z.number()
    .positive('Price must be positive')
    .max(100000, 'Price is too high'),
  stockQuantity: z.number()
    .int('Stock must be a whole number')
    .min(0, 'Stock cannot be negative')
    .max(10000, 'Stock quantity too high'),
  categoryId: z.string().uuid('Please select a category'),
  isbn: z.string()
    .regex(/^(?:\d{13}|\d{10})?$/, 'ISBN must be 10 or 13 digits')
    .optional()
    .or(z.literal('')),
  description: z.string().max(2000, 'Description is too long').optional(),
});

export const customerRegistrationSchema = z.object({
  fullName: z.string()
    .min(3, 'Name must be at least 3 characters'),
  email: z.string()
    .email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters'),
  phone: z.string()
    .regex(/^(\+88)?01[3-9]\d{8}$/, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
});

// Usage with React Hook Form
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(bookSchema),
});
```

### 10.4 Error Handling

```typescript
// components/ErrorBoundary.tsx
'use client';

import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="error-boundary">
          <h2>Something went wrong</h2>
          <button onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Toast notification system
// components/ToastProvider.tsx
interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

const ToastContext = createContext<{
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}>({ toasts: [], addToast: () => {}, removeToast: () => {} });

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast = { ...toast, id };
    
    setToasts((prev) => [...prev, newToast]);
    
    setTimeout(() => {
      removeToast(id);
    }, toast.duration || 5000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
```

### 10.5 Accessibility (WCAG AA)

```typescript
// Custom focus indicator
// globals.css
*:focus-visible {
  outline: 3px solid var(--color-accent-700);
  outline-offset: 2px;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--color-accent-700);
  outline-offset: 2px;
}

/* Skip to main content (optional per requirements) */
/* Not implementing as per user request */

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  :root {
    --color-primary-900: #000000;
    --color-accent-900: #000000;
  }
}

/* ARIA labels and roles */
// Example component
<button
  aria-label="Add to cart"
  aria-pressed={isInCart}
  className="add-to-cart-btn"
>
  <ShoppingCartIcon />
</button>

<nav aria-label="Main navigation">
  {/* Navigation items */}
</nav>

<main id="main-content" role="main">
  {/* Main content */}
</main>

<div role="alert" aria-live="polite">
  {/* Dynamic announcements */}
</div>
```

### 10.6 Performance Optimization

```typescript
// Lazy loading components
import dynamic from 'next/dynamic';

const BookCard = dynamic(() => import('@/components/BookCard'), {
  loading: () => <BookCardSkeleton />,
});

const FilterSidebar = dynamic(() => import('@/components/FilterSidebar'), {
  ssr: false,
  loading: () => <FilterSidebarSkeleton />,
});

// Code splitting for routes
// app/catalogue/page.tsx
export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Image optimization
// Already configured in next.config.js

// Bundle analysis
// npm install --save-dev @next/bundle-analyzer
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({});
```

### 10.7 SEO Meta Tags

```typescript
// app/layout.tsx
import type { Metadata } from 'next';

export const meta Metadata = {
  title: 'The Book Shelf | Discover Your Next Great Read',
  description: 'Browse our curated collection of books across all genres. From fiction to non-fiction, find your perfect read today.',
  keywords: ['books', 'bookstore', 'fiction', 'non-fiction', 'online bookstore'],
  authors: [{ name: 'The Book Shelf' }],
  openGraph: {
    title: 'The Book Shelf',
    description: 'Discover your next great read',
    type: 'website',
    locale: 'en_BD',
    siteName: 'The Book Shelf',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Book Shelf',
    description: 'Discover your next great read',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Dynamic metadata for book pages
// app/book/[id]/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = await getBookById(params.id);
  
  return {
    title: `${book.title} by ${book.author} | The Book Shelf`,
    description: book.description,
    openGraph: {
      title: book.title,
      description: book.description,
      images: [book.coverImageUrl],
    },
  };
}
```

---

## APPENDICES

### Appendix A: File Structure

```
the-bookshelf/
├── app/
│   ├── (customer)/
│   │   ├── page.tsx
│   │   ├── catalogue/
│   │   ├── book/
│   │   ├── cart/
│   │   └── checkout/
│   ├── (admin)/
│   │   └── admin/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── customer/
│   ├── admin/
│   └── shared/
├── stores/
├── lib/
├── types/
├── data/
└── public/
```

### Appendix B: Design Tokens

```typescript
// lib/designTokens.ts
export const designTokens = {
  colors: {
    primary: {
      900: '#1A1A1A',
      800: '#2D2D2D',
      700: '#404040',
    },
    accent: {
      900: '#44403C',
      800: '#57534E',
      700: '#78716C',
    },
    // ... more tokens
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 3px rgba(0,0,0,0.1)',
    md: '0 4px 12px rgba(0,0,0,0.08)',
    lg: '0 8px 24px rgba(0,0,0,0.12)',
  },
};
```

---