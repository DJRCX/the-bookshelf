# The Book Shelf — Master Task List (Live Status)

> **Stack (current repo):** Next.js 16.2.4 · React 19.2.4 · TypeScript · Tailwind CSS · Radix/shadcn-style UI · Zustand · Framer Motion
> **Agents:** `frontend-specialist` · `project-planner`
> **Skills:** `frontend-design`, `ui-ux-pro-max`, `tailwind-patterns`, `plan-writing`

---

## PHASE 1 — Project Scaffolding & Config

- [x] **1.1** Scaffold project with Next.js App Router + TypeScript + Tailwind + ESLint
- [x] **1.2** Install core dependencies (zustand, framer-motion, react-hook-form, zod, lucide, embla, recharts, etc.)
- [x] **1.3** Initialize UI foundation and base primitives
- [x] **1.4** Create `.env.example` + `.env.local` with admin creds and app constants
- [x] **1.5** Update `tailwind.config.ts` with project tokens
- [x] **1.6** Create `app/globals.css` with theme variables and base styles
- [x] **1.7** Update `next.config.ts` with image remote patterns
- [x] **1.8** Configure `tsconfig.json` path aliases
- [x] **1.9** Configure lint/format/postcss tooling

---

## PHASE 2 — Type System & Data Layer

- [x] **2.1** `types/book.ts` — Book interface
- [x] **2.2** `types/category.ts` — Category interface
- [x] **2.3** `types/customer.ts` — Customer interface
- [x] **2.4** `types/order.ts` — Order + OrderItem + OrderStatus
- [x] **2.5** `types/cart.ts` — Cart + CartItem
- [x] **2.6** `types/index.ts` — re-export all types
- [x] **2.7** `lib/constants.ts` — storage/status/app constants
- [x] **2.8** `lib/utils.ts` — utility helpers
- [x] **2.9** `lib/localStorage.ts` — typed localStorage helpers
- [x] **2.10** `lib/validators.ts` — Zod schemas
- [x] **2.11** `services/bookService.ts` — book CRUD and querying
- [x] **2.12** `services/categoryService.ts` — category CRUD + delete guard
- [x] **2.13** `services/orderService.ts` — order create/read/update
- [x] **2.14** `services/customerService.ts` — customer registration and retrieval
- [x] **2.15** `services/authService.ts` — admin/customer auth helpers
- [x] **2.16** `data/seed.ts` — initialize local seed data

---

## PHASE 3 — Zustand Stores

- [x] **3.1** `stores/cartStore.ts` — persisted cart store
- [x] **3.2** `stores/authStore.ts` — persisted auth store
- [x] **3.3** `stores/useToast.ts` — toast queue store

---

## PHASE 4 — Shared UI Components

- [x] **4.1** `components/shared/LoadingSpinner.tsx`
- [x] **4.2** `components/shared/EmptyState.tsx`
- [x] **4.3** `components/shared/Breadcrumb.tsx`
- [x] **4.4** `components/shared/Pagination.tsx`
- [x] **4.5** `components/shared/ConfirmModal.tsx`
- [x] **4.6** `components/shared/DataInitializer.tsx`
- [x] **4.7** `components/customer/Header.tsx`
- [x] **4.8** `components/customer/Footer.tsx`
- [x] **4.9** `components/customer/BottomNav.tsx`
- [x] **4.10** `components/customer/BookCard.tsx`
- [x] **4.11** `components/customer/BookGrid.tsx`
- [x] **4.12** `components/customer/HeroCarousel.tsx`
- [x] **4.13** `components/customer/FilterSidebar.tsx`
- [x] **4.14** `components/customer/SearchBar.tsx`
- [x] **4.15** `components/admin/AdminSidebar.tsx`
- [x] **4.16** `components/admin/AdminHeader.tsx`
- [x] **4.17** `components/admin/StatCard.tsx`
- [x] **4.18** `components/admin/BookTable.tsx`
- [x] **4.19** `components/admin/BookForm.tsx`
- [x] **4.20** `components/admin/OrderTable.tsx`
- [x] **4.21** `components/admin/OrderDetails.tsx`
- [x] **4.22** `components/admin/RevenueChart.tsx`
- [x] **4.23** `components/admin/CategoryForm.tsx`

---

## PHASE 5 — Customer Pages

- [x] **5.1** `app/(customer)/layout.tsx` — Header + Footer + BottomNav + Toaster
- [x] **5.2** `app/(customer)/page.tsx` — Home sections implemented
- [x] **5.3** `app/(customer)/catalogue/page.tsx` — filtering/search/sort/pagination
- [x] **5.4** `app/(customer)/book/[id]/page.tsx` — detail view + cart actions
- [x] **5.5** `app/(customer)/cart/page.tsx` — cart management
- [x] **5.6** `app/(customer)/checkout/page.tsx` — checkout + order creation
- [x] **5.7** `app/(customer)/order-success/page.tsx` — confirmation page
- [x] **5.8** `app/(customer)/login/page.tsx`
- [x] **5.9** `app/(customer)/register/page.tsx`
- [x] **5.10** `app/not-found.tsx`

---

## PHASE 6 — Admin Panel

- [x] **6.1** `middleware.ts` — protect `/admin/*` routes
- [x] **6.2** `app/admin/(dashboard)/layout.tsx` — admin shell
- [x] **6.3** `app/admin/login/page.tsx` — admin auth page
- [x] **6.4** `app/admin/(dashboard)/page.tsx` — dashboard
- [x] **6.5** `app/admin/(dashboard)/books/page.tsx`
- [x] **6.6** `app/admin/(dashboard)/books/new/page.tsx`
- [x] **6.7** `app/admin/(dashboard)/books/edit/[id]/page.tsx`
- [x] **6.8** `app/admin/(dashboard)/categories/page.tsx`
- [x] **6.9** `app/admin/(dashboard)/orders/page.tsx`
- [x] **6.10** `app/admin/(dashboard)/orders/[id]/page.tsx`
- [x] **6.11** `app/admin/(dashboard)/inventory/page.tsx`
- [x] **6.12** `app/admin/(dashboard)/customers/page.tsx`

---

## PHASE 7 — Data Initialization

- [x] **7.1** Add `<DataInitializer />` to `app/layout.tsx`
- [ ] **7.2** `app/api/seed/route.ts` — optional dev reset endpoint

---

## PHASE 8 — Polish & QA

- [ ] **8.1** Framer Motion page transitions in customer layout
- [ ] **8.2** Framer Motion modal/drawer enter-exit animations
- [ ] **8.3** Confirm toast coverage for customer/admin critical actions
- [ ] **8.4** Add React Error Boundary at root
- [ ] **8.5** Accessibility audit (landmarks, labels, keyboard, focus trap)
- [ ] **8.6** SEO metadata audit for all pages
- [ ] **8.7** Verify skeleton loading states on key lists/tables
- [ ] **8.8** Manual test — Customer flow end-to-end
- [ ] **8.9** Manual test — Admin flow end-to-end
- [ ] **8.10** Validate edge cases (stock, empty cart, duplicate email, quantity caps)
- [ ] **8.11** Responsive test at 320, 768, 1024, 1440
- [x] **8.12** Run `npm run build` and verify zero TypeScript errors
- [ ] **8.13** Run `npm run lint` and verify zero warnings/violations
- [x] **8.14** Fix lint failures (resolved from 19 errors, 7 warnings to warning-only)
- [ ] **8.16** Resolve final lint warning in `components/admin/BookForm.tsx` (`react-hooks/incompatible-library`)
- [ ] **8.15** Migrate deprecated `middleware.ts` convention to Next.js `proxy` convention

---

## ✅ DONE WHEN

- [ ] `npm run build` passes with zero errors
- [ ] `npm run lint` passes with zero warnings/violations
- [ ] Customer flow works end-to-end
- [ ] Admin CRUD flow works end-to-end
- [ ] Admin routes are protected
- [ ] Data persists across refreshes
- [ ] UI is responsive from 320px to 1440px
- [ ] Toasts and loading states are consistently handled

---

## Notes
- Currency: BDT (delivery fee configured via env)
- Admin credentials sourced from `.env.local`
- Data persistence: `thebookshelf_*` localStorage keys
- Password/session approach is demo-only
- Docs follow current implemented route naming (`/order-success`); if renamed later, update docs together
- Latest verification: build passes; lint has 0 errors and 1 warning
