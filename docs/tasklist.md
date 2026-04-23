# The Book Shelf — Master Task List

> **Stack:** Next.js 14.2 · TypeScript · Tailwind CSS · shadcn/ui · Zustand · Framer Motion  
> **Agents:** `frontend-specialist` · `project-planner`  
> **Skills:** `frontend-design`, `ui-ux-pro-max`, `react-best-practices`, `tailwind-patterns`, `plan-writing`

---

## PHASE 1 — Project Scaffolding & Config

- [ ] **1.1** Scaffold project: `npx create-next-app@latest the-bookshelf --typescript --tailwind --eslint --app` inside `c:\Work\book-website\`
- [ ] **1.2** Install dependencies: `zustand framer-motion react-hook-form zod @hookform/resolvers lucide-react embla-carousel-react recharts nanoid date-fns class-variance-authority @radix-ui/react-slot tailwind-merge clsx`
- [ ] **1.3** Init shadcn/ui: `npx shadcn@latest init` (stone base) + add `button card input label dialog dropdown-menu select separator toast toaster tooltip skeleton`
- [ ] **1.4** Create `.env.example` + `.env.local` with `NEXT_PUBLIC_ADMIN_USERNAME`, `NEXT_PUBLIC_ADMIN_PASSWORD`, `NEXT_PUBLIC_CURRENCY=BDT`, `NEXT_PUBLIC_DELIVERY_FEE=100`, `NEXT_PUBLIC_APP_NAME`
- [ ] **1.5** Update `tailwind.config.ts` — Playfair Display serif, Inter sans, stone color tokens (`accent-900` → `#44403C`), shimmer keyframe, accordion animations
- [ ] **1.6** Create `app/globals.css` — HSL stone CSS variables, base typography, shimmer keyframe, reduced-motion media query
- [ ] **1.7** Update `next.config.js` — Unsplash + placehold.co remote image patterns, `swcMinify: true`
- [ ] **1.8** Configure `tsconfig.json` path aliases: `@/components`, `@/stores`, `@/lib`, `@/types`, `@/services`, `@/hooks`, `@/data`
- [ ] **1.9** Create `.eslintrc.json`, `.prettierrc`, `postcss.config.js`

---

## PHASE 2 — Type System & Data Layer

- [ ] **2.1** `types/book.ts` — Book interface (id, title, author, isbn, categoryId, price, stockQuantity, description, coverImageUrl, publisher, publishedDate, status, isFeatured, isBestSeller, createdAt, updatedAt)
- [ ] **2.2** `types/category.ts` — Category interface
- [ ] **2.3** `types/customer.ts` — Customer interface (id, fullName, email, password, phone, address, city, postalCode, createdAt, lastLogin)
- [ ] **2.4** `types/order.ts` — Order, OrderItem interfaces; `OrderStatus` union type (`'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'`)
- [ ] **2.5** `types/cart.ts` — Cart, CartItem interfaces
- [ ] **2.6** `types/index.ts` — re-export all types
- [ ] **2.7** `lib/constants.ts` — `STORAGE_KEYS`, `ORDER_STATUSES`, `DELIVERY_FEE`, `ITEMS_PER_PAGE=12`, `ERROR_MESSAGES` object
- [ ] **2.8** `lib/utils.ts` — `cn()`, `formatPrice()` (BDT), `formatDate()`, `formatRelativeDate()`, `generateOrderNumber()` (ORD-YYYYMMDD-XXXX), `hashPassword()` (btoa)
- [ ] **2.9** `lib/localStorage.ts` — typed getters/setters for all 8 keys with try/catch quota-exceeded handling
- [ ] **2.10** `lib/validators.ts` — Zod: `BookFormSchema`, `CustomerRegistrationSchema`, `CheckoutSchema`, `AdminLoginSchema`
- [ ] **2.11** `services/bookService.ts` — `getAllBooks`, `getBookById`, `createBook`, `updateBook`, `deleteBook`, `softDeleteBook`, `searchBooks`, `filterBooks`, `sortBooks`, `paginateBooks`, `getFeaturedBooks`, `getNewArrivals`, `getBestSellers`
- [ ] **2.12** `services/categoryService.ts` — CRUD + `getCategoryBookCount` (blocks delete if books exist)
- [ ] **2.13** `services/orderService.ts` — `createOrder` (deducts stock, generates order number), `getAllOrders`, `getOrderById`, `updateOrderStatus`, `getOrdersByCustomer`
- [ ] **2.14** `services/customerService.ts` — `registerCustomer` (unique email check), `loginCustomer`, `getAllCustomers`, `getCustomerById`
- [ ] **2.15** `services/authService.ts` — `loginAdmin`, `isAdminLoggedIn` (24h expiry), `logoutAdmin`, `loginCustomerSession`, `logoutCustomer`
- [ ] **2.16** `data/seed.ts` — `initializeData()` with: 10 categories, 35 books (mix featured/bestseller/new, prices 200–1500 BDT, Unsplash URLs), 8 customers, 12 orders (all statuses), 1 admin user

---

## PHASE 3 — Zustand Stores

- [ ] **3.1** `stores/cartStore.ts` — Zustand + persist → `thebookshelf_cart`; actions: `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `mergeGuestCart`; computed: `itemCount`, `subtotal`, `total`
- [ ] **3.2** `stores/authStore.ts` — Zustand + persist → `thebookshelf_auth`; actions: `loginUser`, `logoutUser`, `loginAdmin`, `logoutAdmin`
- [ ] **3.3** `stores/useToast.ts` — toast queue store (not persisted); `addToast(msg, type, duration)`, `removeToast(id)`

---

## PHASE 4 — Shared UI Components

- [ ] **4.1** `components/shared/LoadingSpinner.tsx`
- [ ] **4.2** `components/shared/EmptyState.tsx` — icon + heading + message + optional CTA
- [ ] **4.3** `components/shared/Breadcrumb.tsx` — accessible nav with `aria-label="breadcrumb"`
- [ ] **4.4** `components/shared/Pagination.tsx` — prev/next + page numbers, disabled at boundaries
- [ ] **4.5** `components/shared/ConfirmModal.tsx` — Radix Dialog wrapper with confirm/cancel
- [ ] **4.6** `components/shared/DataInitializer.tsx` — client component, runs `initializeData()` on mount if localStorage empty
- [ ] **4.7** `components/customer/Header.tsx` — sticky, 3-col grid (nav|logo|search+cart+user), cart badge from store, user dropdown, mobile hamburger, scroll shadow
- [ ] **4.8** `components/customer/Footer.tsx` — 4-col grid (About | Quick Links | Customer Service | Contact+Social), copyright
- [ ] **4.9** `components/customer/BottomNav.tsx` — fixed bottom, 4 items, `md:hidden`
- [ ] **4.10** `components/customer/BookCard.tsx` — square image, quick-view hover overlay, stock badge, wishlist btn (UI only), Playfair title (2-line clamp), Add to Cart + Buy Now; Framer Motion lift on hover
- [ ] **4.11** `components/customer/BookGrid.tsx` — responsive 1→2→3→4 col grid, skeleton fallback
- [ ] **4.12** `components/customer/HeroCarousel.tsx` — Embla, 3 slides, auto-play 5s, dots, arrows
- [ ] **4.13** `components/customer/FilterSidebar.tsx` — slide-in drawer, price range, category checkboxes, in-stock toggle, sort, Apply/Clear buttons
- [ ] **4.14** `components/customer/SearchBar.tsx` — debounced 300ms, Lucide Search icon
- [ ] **4.15** `components/admin/AdminSidebar.tsx` — logo, nav items with active highlight, logout button, collapsible icon-only on tablet
- [ ] **4.16** `components/admin/AdminHeader.tsx` — page title + breadcrumb + action slot
- [ ] **4.17** `components/admin/StatCard.tsx` — icon + label + value + optional trend badge
- [ ] **4.18** `components/admin/BookTable.tsx` — sortable columns, search, pagination (10/page), bulk-select + delete, edit/delete actions
- [ ] **4.19** `components/admin/BookForm.tsx` — React Hook Form + Zod, all 13 fields, image preview, Featured/BestSeller checkboxes
- [ ] **4.20** `components/admin/OrderTable.tsx` — columns with status badges, filter by status
- [ ] **4.21** `components/admin/OrderDetails.tsx` — full order info + status dropdown + save
- [ ] **4.22** `components/admin/RevenueChart.tsx` — Recharts BarChart, monthly totals, stone color
- [ ] **4.23** `components/admin/CategoryForm.tsx` — inline add/edit + delete with book-count guard

---

## PHASE 5 — Customer Pages

- [ ] **5.1** `app/(customer)/layout.tsx` — Header + Footer + BottomNav + Toaster
- [ ] **5.2** `app/(customer)/page.tsx` — Hero carousel, Featured (8), New Arrivals (8), Best Sellers (8), Category Grid (10), Newsletter section
- [ ] **5.3** `app/(customer)/catalogue/page.tsx` — FilterSidebar + SearchBar + sort + BookGrid + pagination; URL search params (`?search&category&sort&page`)
- [ ] **5.4** `app/(customer)/book/[id]/page.tsx` — large cover, full info, quantity selector (1→stockQty), Add to Cart + Buy Now, Related Books (4-6)
- [ ] **5.5** `app/(customer)/cart/page.tsx` — CartItem list with qty controls, CartSummary sidebar, empty state
- [ ] **5.6** `app/(customer)/checkout/page.tsx` — 4-step form: Info → Delivery → Review → Payment (COD default, Card disabled); on submit: create order, deduct stock, clear cart
- [ ] **5.7** `app/(customer)/checkout/confirmation/page.tsx` — order number, summary table, estimated delivery, Continue Shopping CTA
- [ ] **5.8** `app/(customer)/login/page.tsx` — email + password, Remember Me, error toast, link to register
- [ ] **5.9** `app/(customer)/register/page.tsx` — full name, email, password, phone; auto-login on success
- [ ] **5.10** `app/not-found.tsx` — 404 with Playfair heading + CTA to homepage

---

## PHASE 6 — Admin Panel

- [ ] **6.1** `middleware.ts` — protect all `/admin/*` routes; redirect to `/admin/login` if no valid session
- [ ] **6.2** `app/(admin)/admin/layout.tsx` — AdminSidebar + AdminHeader, session check on mount
- [ ] **6.3** `app/(admin)/admin/login/page.tsx` — username + password, validate against env vars, redirect to dashboard
- [ ] **6.4** `app/(admin)/admin/page.tsx` — 4 StatCards (Books/Orders/Customers/Low Stock), Recent Orders table (10), RevenueChart, Quick Actions
- [ ] **6.5** `app/(admin)/admin/books/page.tsx` — BookTable + "Add New Book" button
- [ ] **6.6** `app/(admin)/admin/books/new/page.tsx` — BookForm create mode → save → toast → redirect to list
- [ ] **6.7** `app/(admin)/admin/books/[id]/edit/page.tsx` — BookForm edit mode pre-filled → update → toast → redirect
- [ ] **6.8** `app/(admin)/admin/categories/page.tsx` — category list table + inline add form + delete guard
- [ ] **6.9** `app/(admin)/admin/orders/page.tsx` — OrderTable + status filter
- [ ] **6.10** `app/(admin)/admin/orders/[id]/page.tsx` — OrderDetails + status updater
- [ ] **6.11** `app/(admin)/admin/inventory/page.tsx` — stock table, red/amber row highlights, inline qty edit
- [ ] **6.12** `app/(admin)/admin/customers/page.tsx` — customer list + view details modal with order history

---

## PHASE 7 — Data Initialization

- [ ] **7.1** Add `<DataInitializer />` to `app/layout.tsx` (root layout)
- [ ] **7.2** `app/api/seed/route.ts` — GET `/api/seed` resets + re-seeds all data (dev utility)

---

## PHASE 8 — Polish & QA

- [ ] **8.1** Framer Motion: page transitions in customer layout
- [ ] **8.2** Framer Motion: modal/drawer enter-exit animations
- [ ] **8.3** Toast coverage: Add to Cart, Remove, Login, Logout, Order Placed, all admin CRUD
- [ ] **8.4** React Error Boundary in root layout
- [ ] **8.5** Accessibility audit: landmarks, alt text, labels, focus trap in modals, keyboard nav
- [ ] **8.6** SEO: `export const metadata` on every page; Open Graph in root layout
- [ ] **8.7** Skeleton loading on BookGrid and admin tables
- [ ] **8.8** Manual test — Customer flow:
  - [ ] Register → auto-login → browse → search → filter → book detail → add to cart → update qty → remove → guest checkout → confirmation
  - [ ] Logged-in checkout → order in history
- [ ] **8.9** Manual test — Admin flow:
  - [ ] Login → dashboard stats → add book → edit → delete → add/delete category (with guard) → view orders → update status → inventory inline edit → view customers → logout
- [ ] **8.10** Edge cases: OOS add-to-cart blocked, empty cart checkout blocked, duplicate email blocked, qty capped at stock
- [ ] **8.11** Responsive check: 320px, 768px, 1024px, 1440px
- [ ] **8.12** `npm run build` — zero TypeScript errors
- [ ] **8.13** `npm run lint` — zero ESLint violations

---

## ✅ DONE WHEN

- [ ] `npm run build` passes with zero errors
- [ ] All customer flows work end-to-end
- [ ] All admin CRUD operations functional
- [ ] Admin routes protected (redirect to login)
- [ ] Data persists across page refreshes
- [ ] Responsive on 320px → 1440px
- [ ] All toasts fire correctly
- [ ] Seed data auto-loads on first visit

---

## Notes
- Currency: BDT (৳), Delivery fee: ৳100 fixed
- Admin: `admin` / `admin123` via `.env.local`
- Images: Unsplash covers, placehold.co fallback
- Password: `btoa()` hash (demo only)
- Session: 24h expiry
- Order format: `ORD-YYYYMMDD-XXXX`
- No backend — all data in `thebookshelf_*` localStorage keys
