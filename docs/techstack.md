Perfect! Here's your **finalized Tech Stack Document** ready for implementation:

---

# TECH STACK & CONFIGURATION
## The Book Shelf - E-Commerce Platform

**Version:** 1.0-Final  
**Framework:** Next.js 14.2 (App Router)  
**Language:** TypeScript 5.4  
**Styling:** Tailwind CSS + shadcn/ui  
**State:** Zustand + localStorage  
**Package Manager:** npm  
**Deployment:** Vercel

---

## 1. COMPLETE PACKAGE.JSON

```json
{
  "name": "the-bookshelf",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.4.0",
    "tailwindcss": "^3.4.0",
    "zustand": "^4.5.0",
    "framer-motion": "^11.0.0",
    "react-hook-form": "^7.49.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "lucide-react": "^0.300.0",
    "embla-carousel-react": "^8.0.0",
    "recharts": "^2.10.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "nanoid": "^5.0.0",
    "date-fns": "^3.0.0",
    "class-variance-authority": "^0.7.0",
    "@radix-ui/react-slot": "^1.0.0",
    "@radix-ui/react-dialog": "^1.0.0",
    "@radix-ui/react-dropdown-menu": "^2.0.0",
    "@radix-ui/react-label": "^2.0.0",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-separator": "^1.0.0",
    "@radix-ui/react-toast": "^1.0.0",
    "@radix-ui/react-tooltip": "^1.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "eslint": "^8.56.0",
    "eslint-config-next": "^14.2.0",
    "prettier": "^3.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

---

## 2. ENVIRONMENT VARIABLES

### `.env.example`
```bash
# Admin Credentials (Demo)
NEXT_PUBLIC_ADMIN_USERNAME=admin
NEXT_PUBLIC_ADMIN_PASSWORD=admin123

# App Configuration
NEXT_PUBLIC_APP_NAME="The Book Shelf"
NEXT_PUBLIC_CURRENCY=BDT
NEXT_PUBLIC_DELIVERY_FEE=100
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional: Analytics (add your own if needed)
# NEXT_PUBLIC_VERCEL_ANALYTICS_ID=
```

**Copy to `.env.local` before running:**
```bash
cp .env.example .env.local
```

---

## 3. CONFIGURATION FILES

### `next.config.js`
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  reactStrictMode: true,
  swcMinify: true,
};

module.exports = nextConfig;
```

### `tailwind.config.ts`
```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          900: '#1A1A1A',
          800: '#2D2D2D',
          700: '#404040',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
          900: '#44403C',
          800: '#57534E',
          700: '#78716C',
          600: '#A8A29E',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        shimmer: 'shimmer 1.5s infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
```

### `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["components/*"],
      "@/stores/*": ["stores/*"],
      "@/lib/*": ["lib/*"],
      "@/types/*": ["types/*"],
      "@/services/*": ["services/*"],
      "@/hooks/*": ["hooks/*"],
      "@/data/*": ["data/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### `.eslintrc.json`
```json
{
  "extends": "next/core-web-vitals"
}
```

### `.prettierrc`
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "always"
}
```

### `postcss.config.js`
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## 4. SHADCN/UI CONFIGURATION

### Install shadcn/ui CLI
```bash
npx shadcn@latest init
```

### `components.json` (auto-generated)
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "stone",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

### Install Required Components
```bash
npx shadcn@latest add button card input label dialog dropdown-menu select separator toast tooltip skeleton
```

---

## 5. GLOBAL CSS (app/globals.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 20 14.3% 4.1%;
    --card: 0 0% 100%;
    --card-foreground: 20 14.3% 4.1%;
    --popover: 0 0% 100%;
    --popover-foreground: 20 14.3% 4.1%;
    --primary: 20 14.3% 4.1%;
    --primary-foreground: 60 9.1% 97.8%;
    --secondary: 60 4.8% 95.9%;
    --secondary-foreground: 24 9.8% 10%;
    --muted: 60 4.8% 95.9%;
    --muted-foreground: 25 5.3% 44.7%;
    --accent: 24 9% 34%;
    --accent-foreground: 60 9.1% 97.8%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 60 9.1% 97.8%;
    --border: 20 5.9% 90%;
    --input: 20 5.9% 90%;
    --ring: 20 14.3% 4.1%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 20 14.3% 4.1%;
    --foreground: 60 9.1% 97.8%;
    --card: 20 14.3% 4.1%;
    --card-foreground: 60 9.1% 97.8%;
    --popover: 20 14.3% 4.1%;
    --popover-foreground: 60 9.1% 97.8%;
    --primary: 60 9.1% 97.8%;
    --primary-foreground: 20 14.3% 4.1%;
    --secondary: 12 6.5% 15.1%;
    --secondary-foreground: 60 9.1% 97.8%;
    --muted: 12 6.5% 15.1%;
    --muted-foreground: 24 5.4% 63.9%;
    --accent: 12 6.5% 15.1%;
    --accent-foreground: 60 9.1% 97.8%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 60 9.1% 97.8%;
    --border: 12 6.5% 15.1%;
    --input: 12 6.5% 15.1%;
    --ring: 24 5.7% 82.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
  
  /* Custom focus indicator */
  *:focus-visible {
    @apply outline-2 outline-offset-2 outline-accent-700;
  }
}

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
```

---

## 6. UTILITY FUNCTIONS

### `lib/utils.ts`
```ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
  }).format(price);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatRelativeDate(date: string | Date): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

  return formatDate(date);
}
```

---

## 7. PROJECT STRUCTURE

```
the-bookshelf/
├── app/
│   ├── (customer)/
│   │   ├── page.tsx                    # Homepage
│   │   ├── catalogue/
│   │   │   └── page.tsx
│   │   ├── book/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── cart/
│   │   │   └── page.tsx
│   │   └── checkout/
│   │       └── page.tsx
│   ├── (admin)/
│   │   └── admin/
│   │       ├── page.tsx                # Dashboard
│   │       ├── login/
│   │       │   └── page.tsx
│   │       ├── books/
│   │       │   ├── page.tsx
│   │       │   ├── new/
│   │       │   │   └── page.tsx
│   │       │   └── [id]/
│   │       │       └── edit/
│   │       │           └── page.tsx
│   │       ├── orders/
│   │       │   ├── page.tsx
│   │       │   └── [id]/
│   │       │       └── page.tsx
│   │       ├── categories/
│   │       │   └── page.tsx
│   │       └── customers/
│   │           └── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── not-found.tsx
├── components/
│   ├── ui/                             # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   ├── toast.tsx
│   │   ├── toaster.tsx
│   │   ├── tooltip.tsx
│   │   └── skeleton.tsx
│   ├── customer/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── BottomNav.tsx
│   │   ├── BookCard.tsx
│   │   ├── BookGrid.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── HeroCarousel.tsx
│   │   └── CartDrawer.tsx
│   ├── admin/
│   │   ├── AdminSidebar.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── BookTable.tsx
│   │   ├── BookForm.tsx
│   │   ├── OrderTable.tsx
│   │   ├── RevenueChart.tsx
│   │   └── StatCard.tsx
│   └── shared/
│       ├── LoadingSpinner.tsx
│       └── EmptyState.tsx
├── stores/
│   ├── cartStore.ts
│   ├── authStore.ts
│   └── useToast.ts
├── lib/
│   ├── utils.ts
│   ├── localStorage.ts
│   └── validators.ts
├── services/
│   ├── bookService.ts
│   ├── categoryService.ts
│   ├── orderService.ts
│   └── customerService.ts
├── types/
│   ├── book.ts
│   ├── category.ts
│   ├── order.ts
│   ├── customer.ts
│   └── index.ts
├── data/
│   └── seed.ts
├── public/
│   └── images/
├── .env.example
├── .env.local
├── .eslintrc.json
├── .prettierrc
├── components.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 8. SETUP INSTRUCTIONS

### Step 1: Initialize Project
```bash
npx create-next-app@latest the-bookshelf --typescript --tailwind --eslint
cd the-bookshelf
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Install shadcn/ui
```bash
npx shadcn@latest init
```

### Step 4: Add Required Components
```bash
npx shadcn@latest add button card input label dialog dropdown-menu select separator toast tooltip skeleton
```

### Step 5: Install Additional Packages
```bash
npm install zustand framer-motion react-hook-form zod @hookform/resolvers lucide-react embla-carousel-react recharts nanoid date-fns class-variance-authority @radix-ui/react-slot
```

### Step 6: Setup Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
```bash
NEXT_PUBLIC_ADMIN_USERNAME=admin
NEXT_PUBLIC_ADMIN_PASSWORD=admin123
```

### Step 7: Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

---

## 9. AVAILABLE SCRIPTS

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run format:check     # Check formatting
```

---

## 10. DEFAULT CREDENTIALS

### Admin Login
- **Username:** `admin`
- **Password:** `admin123`

*(Configurable via `.env.local`)*

---

## 11. DEPLOYMENT TO VERCEL

### Option A: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B: Git Integration
1. Push to GitHub/GitLab
2. Import project in Vercel dashboard
3. Set environment variables in Vercel
4. Deploy

### Environment Variables in Vercel
Add these in Vercel dashboard:
- `NEXT_PUBLIC_ADMIN_USERNAME`
- `NEXT_PUBLIC_ADMIN_PASSWORD`
- `NEXT_PUBLIC_CURRENCY`
- `NEXT_PUBLIC_DELIVERY_FEE`

---

## 12. BROWSER SUPPORT

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 5+)

---

## 13. KEY DESIGN DECISIONS

✅ **No Backend** - All data persisted in localStorage  
✅ **Client-Side Auth** - Simple hash for demo purposes  
✅ **shadcn/ui** - Pre-built accessible components  
✅ **Zustand** - Lightweight state management  
✅ **Framer Motion** - Smooth animations  
✅ **Recharts** - Admin dashboard visualizations  
✅ **nanoid** - Fast, unique ID generation  
✅ **date-fns** - Comprehensive date utilities  
✅ **TypeScript** - Full type safety  
✅ **Tailwind CSS** - Utility-first styling  

---