# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## The Book Shelf - E-Commerce Platform

**Version:** 1.0  
**Date:** January 2025  
**Status:** Draft

---

## 1. EXECUTIVE SUMMARY

### 1.1 Project Overview
The Book Shelf is a minimal, classy book e-commerce platform built with Next.js, featuring a black & white aesthetic. The platform will serve as a demo application showcasing full CRUD operations using localStorage (no backend/database), with separate interfaces for customers and administrators.

### 1.2 Business Objectives
- Create a functional demo e-commerce platform for book sales
- Demonstrate frontend-only state management with localStorage
- Provide seamless shopping experience for customers
- Enable comprehensive inventory and order management for admins
- Maintain minimal, elegant design aesthetic aligned with brand identity

### 1.3 Target Audience
- Book enthusiasts looking for diverse genres
- Students and academics
- General readers
- Admin users managing inventory and orders

---

## 2. SCOPE

### 2.1 In Scope
✅ Customer-facing storefront with product catalog  
✅ User authentication (customer accounts + guest checkout)  
✅ Admin panel with full CRUD operations  
✅ Shopping cart and checkout functionality  
✅ Responsive design (mobile, tablet, desktop)  
✅ localStorage-based data persistence  
✅ Search and filter capabilities  
✅ Order management system  

### 2.2 Out of Scope
❌ Backend server/API  
❌ Database integration  
❌ Payment gateway integration (demo checkout only)  
❌ Email notifications  
❌ User reviews/ratings  
❌ Wishlist functionality  
❌ Multi-language support  

---

## 3. USER PERSONAS

### 3.1 Customer (Registered)
- **Name:** Sarah Ahmed
- **Goals:** Browse books, create account for faster checkout, track orders
- **Needs:** Easy navigation, search functionality, secure account

### 3.2 Guest Customer
- **Name:** Rahman Khan
- **Goals:** Quick purchase without account creation
- **Needs:** Simple checkout process, no mandatory registration

### 3.3 Administrator
- **Name:** Admin User
- **Goals:** Manage inventory, process orders, update product catalog
- **Needs:** Intuitive admin dashboard, bulk operations, order tracking

---

## 4. FUNCTIONAL REQUIREMENTS

### 4.1 Authentication & Authorization

#### 4.1.1 Admin Login
**FR-001:** Admin Authentication
- **Description:** Secure admin login system
- **Fields:** Username, Password
- **Storage:** localStorage (encrypted/hashed)
- **Default Credentials:** admin/admin123 (configurable)
- **Session:** Persistent until logout
- **Access Control:** Protect all /admin routes

#### 4.1.2 Customer Registration & Login
**FR-002:** Customer Account Creation
- **Registration Fields:**
  - Full Name (required)
  - Email (required, unique)
  - Password (required, min 6 characters)
  - Phone Number (optional)
  - Address (optional)
  
**FR-003:** Customer Login
- Email/Password authentication
- Session persistence in localStorage
- "Remember Me" functionality

**FR-004:** Guest Checkout
- No account required
- Collect minimal info: Name, Email, Phone, Delivery Address
- Option to create account post-purchase

---

### 4.2 Customer-Facing Pages

#### 4.2.1 Homepage (/)
**FR-005:** Homepage Layout
- **Hero Section:** Brand tagline, CTA button
- **Featured Books:** Curated selection (6-8 books)
- **New Arrivals:** Recently added books (6-8 books)
- **Best Sellers:** Top-selling books (6-8 books)
- **Categories Grid:** Visual category browsing (4-6 categories)
- **Newsletter Signup:** Email capture (UI only)
- **Footer:** About, Contact, Social links, Quick links

#### 4.2.2 Catalogue Page (/catalogue)
**FR-006:** Book Catalog
- **Grid Layout:** Responsive grid (1 col mobile, 2 tablet, 3-4 desktop)
- **Book Card Display:**
  - Cover image
  - Title
  - Author
  - Price
  - Stock status indicator
  - "Add to Cart" button
  
**FR-007:** Search Functionality
- Real-time search by:
  - Book title
  - Author name
  - ISBN
  - Genre/Category
- Search bar in header (global)

**FR-008:** Filter System
- **Price Range:** Slider or min/max inputs
- **Genre/Category:** Multi-select checkboxes
- **Availability:** In stock only toggle
- **Sort Options:** 
  - Price: Low to High
  - Price: High to Low
  - Newest First
  - Best Selling
  - Alphabetical (A-Z)

**FR-009:** Pagination/Infinite Scroll
- 12 books per page
- Page navigation or "Load More" button

#### 4.2.3 Book Details Page (/book/[id])
**FR-010:** Book Information Display
- **Book Cover:** Large image
- **Title & Author:** Prominent display
- **Price:** Clear pricing
- **ISBN:** Book identifier
- **Genre/Category:** Tags
- **Publisher:** (if available)
- **Published Date:** (if available)
- **Stock Status:** Available/Out of Stock
- **Description:** Full book description
- **Quantity Selector:** 1-99 (max available stock)
- **Add to Cart Button:** Primary CTA
- **Related Books:** 4-6 similar books

#### 4.2.4 Shopping Cart (/cart)
**FR-011:** Cart Management
- **Cart Items Display:**
  - Book cover (thumbnail)
  - Title & Author
  - Unit price
  - Quantity selector (+/- buttons)
  - Subtotal per item
  - Remove item button
- **Cart Summary:**
  - Subtotal
  - Delivery fee (fixed or calculated)
  - Total amount
  - Item count
- **Actions:**
  - Continue Shopping button
  - Proceed to Checkout button
  - Clear Cart option
- **Empty State:** Message + CTA to browse books

**FR-012:** Cart Persistence
- Save cart to localStorage
- Persist across sessions
- Merge guest cart with account cart on login

#### 4.2.5 Checkout Page (/checkout)
**FR-013:** Checkout Process
- **Step 1: Customer Information**
  - For guests: Name, Email, Phone, Delivery Address
  - For logged-in users: Pre-filled, editable
  - Option: "Create account with this order"
  
- **Step 2: Delivery Details**
  - Full Address
  - City
  - Postal Code (optional)
  - Delivery Instructions (optional)
  
- **Step 3: Order Summary**
  - List of items
  - Quantities
  - Prices
  - Delivery fee
  - Total amount
  
- **Step 4: Payment (Demo Only)**
  - Payment method selection (UI only)
  - Cash on Delivery (default)
  - Card Payment (disabled/placeholder)
  - "Place Order" button

**FR-014:** Order Confirmation
- Order number generation (unique)
- Order summary display
- Estimated delivery date
- "Continue Shopping" button
- Order saved to localStorage

---

### 4.3 Admin Panel

#### 4.3.1 Admin Dashboard (/admin)
**FR-015:** Dashboard Overview
- **Statistics Cards:**
  - Total Books
  - Total Orders
  - Total Customers
  - Low Stock Alerts
- **Recent Orders:** Last 5-10 orders
- **Quick Actions:** Add Book, View Orders, Manage Inventory

#### 4.3.2 Book Management (/admin/books)
**FR-016:** Book List View
- **Table Display:**
  - Cover image (thumbnail)
  - Title
  - Author
  - Genre
  - Price
  - Stock Quantity
  - Status (Active/Inactive)
  - Actions (Edit, Delete)
- **Bulk Actions:** Select multiple, delete
- **Search:** Quick search within books
- **Pagination:** 10-20 items per page

**FR-017:** Add/Edit Book
- **Form Fields:**
  - Title* (required)
  - Author* (required)
  - ISBN (optional)
  - Genre/Category* (dropdown, required)
  - Price* (required, numeric)
  - Stock Quantity* (required, numeric)
  - Description (textarea)
  - Cover Image URL (text input for image URL)
  - Publisher (optional)
  - Published Date (date picker)
  - Status (Active/Inactive toggle)
  - Featured (checkbox - show on homepage)
  - Best Seller (checkbox)
- **Validation:** Required fields, positive numbers
- **Image Upload:** URL input (no file upload for demo)
- **Save & Cancel buttons**

**FR-018:** Delete Book
- Confirmation modal before deletion
- Check for associated orders (warn if exists)
- Soft delete option (set status to inactive)

#### 4.3.3 Category/Genre Management (/admin/categories)
**FR-019:** Category CRUD
- **List View:** Table with Name, Book Count, Actions
- **Add Category:** Name field
- **Edit Category:** Update name
- **Delete Category:** 
  - Prevent deletion if books exist
  - Or reassign books to another category

#### 4.3.4 Order Management (/admin/orders)
**FR-020:** Order List View
- **Table Display:**
  - Order ID
  - Customer Name
  - Email
  - Order Date
  - Total Amount
  - Status (Pending, Processing, Shipped, Delivered, Cancelled)
  - Actions (View, Update Status)
- **Filter by:** Status, Date Range
- **Search:** By Order ID, Customer Name, Email

**FR-021:** Order Details View
- **Order Information:**
  - Order ID
  - Order Date
  - Customer Details (Name, Email, Phone, Address)
  - Order Items (Title, Quantity, Price, Subtotal)
  - Subtotal
  - Delivery Fee
  - Total Amount
  - Order Status
- **Actions:**
  - Update Status (dropdown)
  - Print Order (UI only)
  - Cancel Order (with reason)

#### 4.3.5 Inventory Management (/admin/inventory)
**FR-022:** Stock Management
- **Low Stock Alert:** Books with quantity < 5
- **Out of Stock:** Books with quantity = 0
- **Quick Update:** Inline stock quantity editing
- **Stock History:** (Optional) Track changes

#### 4.3.6 Customer Management (/admin/customers)
**FR-023:** Customer List
- **Table Display:**
  - Name
  - Email
  - Phone
  - Registration Date
  - Total Orders
  - Actions (View Details)
- **View Details:** Order history, contact info

---

### 4.4 Data Models

#### 4.4.1 Book Schema
```javascript
{
  id: string (UUID/timestamp),
  title: string,
  author: string,
  isbn: string (optional),
  categoryId: string (reference),
  price: number,
  stockQuantity: number,
  description: string,
  coverImageUrl: string,
  publisher: string (optional),
  publishedDate: string (ISO date),
  status: 'active' | 'inactive',
  isFeatured: boolean,
  isBestSeller: boolean,
  createdAt: string (ISO date),
  updatedAt: string (ISO date)
}
```

#### 4.4.2 Category Schema
```javascript
{
  id: string (UUID/timestamp),
  name: string,
  description: string (optional),
  createdAt: string (ISO date)
}
```

#### 4.4.3 Customer Schema
```javascript
{
  id: string (UUID/timestamp),
  fullName: string,
  email: string (unique),
  password: string (hashed),
  phone: string (optional),
  address: string (optional),
  city: string (optional),
  postalCode: string (optional),
  createdAt: string (ISO date),
  lastLogin: string (ISO date)
}
```

#### 4.4.4 Order Schema
```javascript
{
  id: string (UUID/timestamp),
  orderNumber: string (unique, formatted: ORD-YYYYMMDD-XXXX),
  customerId: string (or null for guest),
  customerInfo: {
    name: string,
    email: string,
    phone: string,
    address: string,
    city: string,
    postalCode: string
  },
  items: [
    {
      bookId: string,
      title: string,
      author: string,
      quantity: number,
      unitPrice: number,
      subtotal: number
    }
  ],
  subtotal: number,
  deliveryFee: number,
  totalAmount: number,
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled',
  paymentMethod: 'cod' | 'card',
  paymentStatus: 'pending' | 'paid' | 'failed',
  createdAt: string (ISO date),
  updatedAt: string (ISO date)
}
```

#### 4.4.5 Cart Schema (localStorage)
```javascript
{
  items: [
    {
      bookId: string,
      quantity: number,
      addedAt: string (ISO date)
    }
  ],
  guestInfo: {
    name: string,
    email: string,
    phone: string
  } (optional),
  createdAt: string (ISO date),
  updatedAt: string (ISO date)
}
```

#### 4.4.6 Admin User Schema
```javascript
{
  id: string,
  username: string,
  password: string (hashed),
  role: 'admin',
  createdAt: string (ISO date)
}
```

---

### 4.5 LocalStorage Structure

```javascript
// Keys and Data Structure
localStorage.setItem('thebookshelf_books', JSON.stringify(Book[]));
localStorage.setItem('thebookshelf_categories', JSON.stringify(Category[]));
localStorage.setItem('thebookshelf_customers', JSON.stringify(Customer[]));
localStorage.setItem('thebookshelf_orders', JSON.stringify(Order[]));
localStorage.setItem('thebookshelf_admin', JSON.stringify(AdminUser));
localStorage.setItem('thebookshelf_cart', JSON.stringify(Cart));
localStorage.setItem('thebookshelf_auth', JSON.stringify({
  isLoggedIn: boolean,
  user: Customer | null,
  isAdmin: boolean
}));
localStorage.setItem('thebookshelf_session', JSON.stringify({
  token: string,
  expiresAt: string
}));
```

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### 5.1 Performance
**NFR-001:** Page Load Time
- Homepage: < 2 seconds
- Catalogue: < 3 seconds (with filters)
- Book Details: < 2 seconds

**NFR-002:** localStorage Limits
- Handle localStorage quota exceeded gracefully
- Implement data cleanup strategies
- Warn user if storage is near limit

### 5.2 Usability
**NFR-003:** Responsive Design
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+
- All features accessible on mobile

**NFR-004:** Accessibility
- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast ratio: 4.5:1 minimum (WCAG AA)
- Alt text for all images

**NFR-005:** User Experience
- Loading states for all async operations
- Error messages (user-friendly)
- Success confirmations
- Form validation (real-time)
- Breadcrumb navigation
- 404 page for invalid routes

### 5.3 Security
**NFR-006:** Data Protection
- Password hashing (simple hash for demo, e.g., btoa)
- Admin route protection
- Input sanitization
- XSS prevention (React escapes by default)
- No sensitive data in URLs

**NFR-007:** Session Management
- Auto-logout after 24 hours of inactivity
- Secure logout (clear all session data)
- Prevent concurrent admin logins (optional)

### 5.4 Design & Branding
**NFR-008:** Visual Identity
- Color Scheme: Black (#000000), White (#FFFFFF), Grays (#F5F5F5, #E0E0E0, #757575, #424242)
- Typography: Clean, modern sans-serif (Inter, Poppins, or similar)
- Minimal aesthetic with ample white space
- Consistent spacing and sizing
- Logo integration (provided by client)

**NFR-009:** UI Components
- Consistent button styles
- Form input styling
- Card components
- Modal dialogs
- Toast notifications
- Loading spinners

---

## 6. TECHNICAL SPECIFICATIONS

### 6.1 Technology Stack

#### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context API + localStorage
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Icons:** Lucide React or Heroicons
- **Image Optimization:** Next.js Image component
- **Date Handling:** date-fns or dayjs

#### Development Tools
- **Package Manager:** npm or yarn
- **Linting:** ESLint
- **Code Formatting:** Prettier
- **Type Checking:** TypeScript
- **Version Control:** Git

### 6.2 Project Structure

```
the-bookshelf/
├── app/
│   ├── (customer)/
│   │   ├── page.tsx                    # Homepage
│   │   ├── catalogue/
│   │   │   └── page.tsx                # Catalogue page
│   │   ├── book/
│   │   │   └── [id]/
│   │   │       └── page.tsx            # Book details
│   │   ├── cart/
│   │   │   └── page.tsx                # Shopping cart
│   │   ├── checkout/
│   │   │   └── page.tsx                # Checkout
│   │   ├── login/
│   │   │   └── page.tsx                # Customer login
│   │   ├── register/
│   │   │   └── page.tsx                # Customer registration
│   │   └── layout.tsx                  # Customer layout
│   │
│   ├── (admin)/
│   │   ├── admin/
│   │   │   ├── page.tsx                # Admin dashboard
│   │   │   ├── login/
│   │   │   │   └── page.tsx            # Admin login
│   │   │   ├── books/
│   │   │   │   ├── page.tsx            # Book list
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx        # Add book
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx    # Edit book
│   │   │   ├── categories/
│   │   │   │   └── page.tsx            # Category management
│   │   │   ├── orders/
│   │   │   │   ├── page.tsx            # Order list
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx        # Order details
│   │   │   ├── inventory/
│   │   │   │   └── page.tsx            # Inventory management
│   │   │   ├── customers/
│   │   │   │   └── page.tsx            # Customer list
│   │   │   └── layout.tsx              # Admin layout
│   │   └── middleware.ts               # Admin route protection
│   │
│   ├── api/                            # API routes (if needed for demo)
│   │   └── seed/
│   │       └── route.ts                # Seed dummy data
│   │
│   ├── globals.css                     # Global styles
│   ├── layout.tsx                      # Root layout
│   └── not-found.tsx                   # 404 page
│
├── components/
│   ├── ui/                             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── index.ts
│   │
│   ├── customer/                       # Customer-facing components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── BookCard.tsx
│   │   ├── BookGrid.tsx
│   │   ├── SearchBar.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedBooks.tsx
│   │   ├── NewArrivals.tsx
│   │   ├── BestSellers.tsx
│   │   ├── CategoryGrid.tsx
│   │   └── index.ts
│   │
│   ├── admin/                          # Admin components
│   │   ├── AdminSidebar.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── BookTable.tsx
│   │   ├── BookForm.tsx
│   │   ├── OrderTable.tsx
│   │   ├── OrderDetails.tsx
│   │   ├── StatCard.tsx
│   │   ├── CategoryForm.tsx
│   │   └── index.ts
│   │
│   └── shared/
│       ├── SEO.tsx
│       └── index.ts
│
├── context/
│   ├── AuthContext.tsx                 # Authentication context
│   ├── CartContext.tsx                 # Cart context
│   └── index.ts
│
├── hooks/
│   ├── useAuth.ts
│   ├── useCart.ts
│   ├── useBooks.ts
│   ├── useOrders.ts
│   └── useLocalStorage.ts
│
├── lib/
│   ├── localStorage.ts                 # localStorage utilities
│   ├── utils.ts                        # Helper functions
│   ├── validators.ts                   # Zod schemas
│   └── constants.ts                    # App constants
│
├── services/
│   ├── bookService.ts                  # Book CRUD operations
│   ├── categoryService.ts              # Category CRUD
│   ├── orderService.ts                 # Order operations
│   ├── customerService.ts              # Customer operations
│   └── authService.ts                  # Auth operations
│
├── types/
│   ├── book.ts
│   ├── category.ts
│   ├── customer.ts
│   ├── order.ts
│   ├── cart.ts
│   └── index.ts
│
├── data/
│   └── seed.ts                         # Dummy data generator
│
├── middleware.ts                       # Route protection
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

### 6.3 Key Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "tailwindcss": "^3.3.0",
    "react-hook-form": "^7.48.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "lucide-react": "^0.294.0",
    "date-fns": "^3.0.0",
    "uuid": "^9.0.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/uuid": "^9.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^14.0.0",
    "prettier": "^3.0.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

---

## 7. USER FLOWS

### 7.1 Customer Registration Flow
```
1. User clicks "Register" → /register
2. Fills registration form (Name, Email, Password, Phone)
3. Submits form
4. Validation checks:
   - Email uniqueness
   - Password strength
   - Required fields
5. If valid:
   - Create customer record in localStorage
   - Auto-login
   - Redirect to homepage or previous page
   - Show success toast
6. If invalid:
   - Show error messages
   - Keep form data
```

### 7.2 Customer Login Flow
```
1. User clicks "Login" → /login
2. Enters email and password
3. Submits form
4. Validation:
   - Check credentials against localStorage
5. If valid:
   - Set auth context
   - Store session in localStorage
   - Merge guest cart with account cart (if any)
   - Redirect to homepage or previous page
6. If invalid:
   - Show error message
```

### 7.3 Guest Checkout Flow
```
1. User adds items to cart (as guest)
2. Clicks "Checkout" → /checkout
3. Fills customer info (Name, Email, Phone, Address)
4. Reviews order summary
5. Selects payment method (COD)
6. Clicks "Place Order"
7. System:
   - Generate order number
   - Create order record
   - Reduce stock quantities
   - Clear cart
   - Show order confirmation
8. Option: "Create account with this order"
```

### 7.4 Registered User Checkout Flow
```
1. User adds items to cart (logged in)
2. Clicks "Checkout" → /checkout
3. Pre-filled customer info (editable)
4. Reviews order summary
5. Selects payment method
6. Clicks "Place Order"
7. System:
   - Generate order number
   - Create order record with customerId
   - Reduce stock quantities
   - Clear cart
   - Show order confirmation
   - Send to order history
```

### 7.5 Book Browsing Flow
```
1. User lands on homepage
2. Options:
   a. Click "Shop Now" → /catalogue
   b. Click category → /catalogue?category=X
   c. Use search bar → /catalogue?search=X
   d. Click featured/new/bestseller book → /book/[id]
3. On catalogue page:
   - Apply filters (price, genre, availability)
   - Sort results
   - Browse pages
4. Click book card → /book/[id]
5. View details, add to cart or continue browsing
```

### 7.6 Admin Login Flow
```
1. Navigate to /admin/login
2. Enter username and password
3. Submit
4. Validate against admin credentials in localStorage
5. If valid:
   - Set admin session
   - Redirect to /admin/dashboard
6. If invalid:
   - Show error
```

### 7.7 Admin Book Management Flow
```
ADD BOOK:
1. Admin navigates to /admin/books/new
2. Fills book form
3. Uploads image (URL input)
4. Submits
5. Validation
6. If valid:
   - Generate unique ID
   - Save to localStorage
   - Redirect to book list
   - Show success message

EDIT BOOK:
1. Admin clicks "Edit" on book row
2. Navigate to /admin/books/[id]/edit
3. Form pre-filled with current data
4. Admin modifies fields
5. Submits
6. Update localStorage
7. Show success message

DELETE BOOK:
1. Admin clicks "Delete" on book row
2. Confirmation modal appears
3. Admin confirms
4. Check for associated orders
5. If orders exist: warn or prevent
6. Delete or set status to inactive
7. Update localStorage
8. Show success message
```

### 7.8 Admin Order Management Flow
```
1. Admin navigates to /admin/orders
2. Views order list
3. Options:
   - Filter by status
   - Search by order ID/customer
   - Click order to view details
4. On order details:
   - View full order information
   - Update order status (dropdown)
   - Save changes
5. Update localStorage
6. Show success message
```

---

## 8. DUMMY DATA SPECIFICATIONS

### 8.1 Categories (8-10 categories)
```javascript
[
  { id: '1', name: 'Fiction', description: 'Fictional literature' },
  { id: '2', name: 'Non-Fiction', description: 'Factual books' },
  { id: '3', name: 'Science Fiction', description: 'Sci-fi genre' },
  { id: '4', name: 'Mystery & Thriller', description: 'Suspenseful stories' },
  { id: '5', name: 'Romance', description: 'Love stories' },
  { id: '6', name: 'Biography', description: 'Life stories' },
  { id: '7', name: 'Self-Help', description: 'Personal development' },
  { id: '8', name: 'History', description: 'Historical accounts' },
  { id: '9', name: 'Children', description: "Kids' books" },
  { id: '10', name: 'Poetry', description: 'Poetic works' }
]
```

### 8.2 Books (30-40 books)
Sample books across categories with:
- Mix of featured, best sellers, and new arrivals
- Price range: 200-1500 BDT
- Stock quantities: 0-100
- Mix of in-stock and out-of-stock
- Realistic titles, authors, descriptions
- Cover images from Unsplash or placeholder

Example:
```javascript
{
  id: '1',
  title: 'The Alchemist',
  author: 'Paulo Coelho',
  isbn: '9780062315007',
  categoryId: '1',
  price: 450,
  stockQuantity: 25,
  description: 'A magical story about following your dreams...',
  coverImageUrl: 'https://images.unsplash.com/...',
  publisher: 'HarperOne',
  publishedDate: '1988-01-01',
  status: 'active',
  isFeatured: true,
  isBestSeller: true,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z'
}
```

### 8.3 Customers (5-10 sample customers)
```javascript
{
  id: '1',
  fullName: 'Sarah Ahmed',
  email: 'sarah.ahmed@email.com',
  password: 'hashed_password',
  phone: '+8801712345678',
  address: '123 Dhanmondi, Dhaka',
  city: 'Dhaka',
  postalCode: '1209',
  createdAt: '2024-01-01T00:00:00Z',
  lastLogin: '2024-01-15T00:00:00Z'
}
```

### 8.4 Orders (10-15 sample orders)
- Mix of statuses (pending, processing, shipped, delivered, cancelled)
- Both guest and registered customer orders
- Various order amounts
- Recent dates (last 30 days)

### 8.5 Admin User
```javascript
{
  id: 'admin-1',
  username: 'admin',
  password: 'admin123', // or hashed
  role: 'admin',
  createdAt: '2024-01-01T00:00:00Z'
}
```

---

## 9. ROUTE STRUCTURE

### 9.1 Customer Routes
```
/                           Homepage
/catalogue                  Book catalogue
/catalogue?category=X       Filtered by category
/catalogue?search=X         Search results
/book/[id]                  Book details page
/cart                       Shopping cart
/checkout                   Checkout page
/login                      Customer login
/register                   Customer registration
/profile                    Customer profile (optional)
/orders                     Order history (optional)
/about                      About page (footer)
/contact                    Contact page (footer)
```

### 9.2 Admin Routes (Protected)
```
/admin                      Dashboard
/admin/login                Admin login
/admin/books                Book list
/admin/books/new            Add new book
/admin/books/[id]/edit      Edit book
/admin/categories           Category management
/admin/orders               Order list
/admin/orders/[id]          Order details
/admin/inventory            Inventory management
/admin/customers            Customer list
```

### 9.3 API Routes (Optional for demo)
```
/api/seed                   Seed database with dummy data
/api/export                 Export data as JSON
/api/import                 Import data from JSON
```

---

## 10. COMPONENT SPECIFICATIONS

### 10.1 Header Component
**Props:**
- cartItemCount: number
- isLoggedIn: boolean
- user: Customer | null

**Features:**
- Logo (clickable → homepage)
- Navigation links (Home, Catalogue)
- Search bar (desktop)
- Cart icon with badge
- Login/Register or User menu (dropdown)
- Mobile hamburger menu
- Sticky on scroll

### 10.2 Footer Component
**Sections:**
- About The Book Shelf (brief description)
- Quick Links (Home, Catalogue, About, Contact)
- Customer Service (FAQ, Shipping, Returns)
- Contact Info (email, phone, address)
- Social Media Icons
- Copyright notice

### 10.3 BookCard Component
**Props:**
- book: Book
- onAddToCart: (bookId: string) => void

**Display:**
- Cover image
- Title (truncate if long)
- Author
- Price
- Stock indicator
- Add to cart button
- Hover effects

### 10.4 FilterSidebar Component
**Props:**
- categories: Category[]
- filters: FilterState
- onFilterChange: (filters: FilterState) => void

**Features:**
- Price range slider
- Category checkboxes
- In-stock toggle
- Sort dropdown
- Clear filters button
- Mobile: Drawer/Modal

### 10.5 CartItem Component
**Props:**
- item: CartItem
- onUpdateQuantity: (bookId: string, quantity: number) => void
- onRemove: (bookId: string) => void

**Display:**
- Thumbnail
- Title & Author
- Price
- Quantity controls (+/-)
- Subtotal
- Remove button

### 10.6 AdminSidebar Component
**Features:**
- Logo
- Navigation menu:
  - Dashboard
  - Books
  - Categories
  - Orders
  - Inventory
  - Customers
- Logout button
- Collapsible on mobile

### 10.7 BookTable Component
**Props:**
- books: Book[]
- categories: Category[]
- onEdit: (id: string) => void
- onDelete: (id: string) => void

**Features:**
- Sortable columns
- Search within table
- Pagination
- Bulk select
- Actions dropdown

### 10.8 BookForm Component
**Props:**
- book?: Book (for edit mode)
- categories: Category[]
- onSubmit: (book: BookFormData) => void
- onCancel: () => void

**Features:**
- All book fields
- Validation
- Image preview
- Save draft (localStorage)
- Cancel confirmation

### 10.9 Toast/Notification Component
**Props:**
- message: string
- type: 'success' | 'error' | 'info' | 'warning'
- duration: number
- onClose: () => void

**Features:**
- Auto-dismiss
- Manual close
- Position (top-right)
- Animation

### 10.10 Modal Component
**Props:**
- isOpen: boolean
- onClose: () => void
- title: string
- children: ReactNode

**Features:**
- Overlay click to close
- ESC key to close
- Focus trap
- Responsive

---

## 11. VALIDATION RULES

### 11.1 Book Form Validation
```javascript
{
  title: {
    required: 'Title is required',
    minLength: { value: 3, message: 'Title must be at least 3 characters' },
    maxLength: { value: 200, message: 'Title must be less than 200 characters' }
  },
  author: {
    required: 'Author is required',
    minLength: { value: 3, message: 'Author must be at least 3 characters' }
  },
  price: {
    required: 'Price is required',
    min: { value: 0, message: 'Price must be positive' },
    max: { value: 100000, message: 'Price is too high' }
  },
  stockQuantity: {
    required: 'Stock quantity is required',
    min: { value: 0, message: 'Stock cannot be negative' },
    max: { value: 10000, message: 'Stock quantity too high' },
    valueAsNumber: true
  },
  categoryId: {
    required: 'Category is required'
  },
  isbn: {
    pattern: {
      value: /^(?:\d{13}|\d{10})?$/,
      message: 'ISBN must be 10 or 13 digits'
    }
  }
}
```

### 11.2 Customer Registration Validation
```javascript
{
  fullName: {
    required: 'Full name is required',
    minLength: { value: 3, message: 'Name must be at least 3 characters' }
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Invalid email address'
    }
  },
  password: {
    required: 'Password is required',
    minLength: { value: 6, message: 'Password must be at least 6 characters' }
  },
  phone: {
    pattern: {
      value: /^(\+88)?01[3-9]\d{8}$/,
      message: 'Invalid phone number'
    }
  }
}
```

### 11.3 Checkout Form Validation
```javascript
{
  name: { required: 'Name is required' },
  email: { 
    required: 'Email is required',
    pattern: { value: EMAIL_REGEX, message: 'Invalid email' }
  },
  phone: {
    required: 'Phone is required',
    pattern: { value: PHONE_REGEX, message: 'Invalid phone' }
  },
  address: { required: 'Address is required' },
  city: { required: 'City is required' }
}
```

---

## 12. ERROR HANDLING

### 12.1 Error Types
- **Validation Errors:** Form field errors (inline)
- **Authentication Errors:** Invalid credentials, session expired
- **Authorization Errors:** Unauthorized access to admin routes
- **Data Errors:** localStorage quota exceeded, data corruption
- **Network Errors:** (if using API routes)

### 12.2 Error Messages
```javascript
const ERROR_MESSAGES = {
  // Auth
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_EXISTS: 'Email already registered',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  UNAUTHORIZED: 'You do not have permission to access this page',
  
  // Books
  BOOK_NOT_FOUND: 'Book not found',
  OUT_OF_STOCK: 'This book is out of stock',
  INSUFFICIENT_STOCK: 'Only X copies available',
  
  // Cart
  CART_EMPTY: 'Your cart is empty',
  ITEM_REMOVED: 'Item has been removed from cart',
  
  // Orders
  ORDER_FAILED: 'Failed to place order. Please try again.',
  ORDER_SUCCESS: 'Order placed successfully!',
  
  // General
  SOMETHING_WRONG: 'Something went wrong. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  STORAGE_FULL: 'Storage limit reached. Please clear some data.'
}
```

### 12.3 Error Boundaries
- React Error Boundary for component crashes
- Global error handler for uncaught errors
- 404 page for invalid routes
- Fallback UI for failed components

---

## 13. TESTING STRATEGY

### 13.1 Manual Testing Checklist

**Customer Flow:**
- [ ] Register new account
- [ ] Login with registered account
- [ ] Logout
- [ ] Browse homepage sections
- [ ] Search for books
- [ ] Filter by category
- [ ] Filter by price range
- [ ] Sort books
- [ ] View book details
- [ ] Add book to cart
- [ ] Update cart quantity
- [ ] Remove from cart
- [ ] Guest checkout
- [ ] Registered user checkout
- [ ] View order confirmation
- [ ] Responsive design (mobile, tablet, desktop)

**Admin Flow:**
- [ ] Admin login
- [ ] View dashboard
- [ ] Add new book
- [ ] Edit existing book
- [ ] Delete book
- [ ] Add category
- [ ] Edit category
- [ ] Delete category (with validation)
- [ ] View orders
- [ ] Update order status
- [ ] View inventory
- [ ] Low stock alerts
- [ ] View customers
- [ ] Admin logout
- [ ] Route protection (try accessing /admin without login)

**Edge Cases:**
- [ ] Add to cart when out of stock
- [ ] Checkout with empty cart
- [ ] Add more than available stock
- [ ] Invalid form submissions
- [ ] localStorage full scenario
- [ ] Session timeout
- [ ] Concurrent cart updates

### 13.2 Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

---

## 14. DEPLOYMENT

### 14.1 Platform Options
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **GitHub Pages** (with limitations)

### 14.2 Deployment Steps
```bash
# 1. Build the application
npm run build

# 2. Test production build locally
npm start

# 3. Deploy to Vercel
vercel

# Or push to GitHub and connect to Vercel
git push origin main
```

### 14.3 Environment Variables
```bash
# .env.local
NEXT_PUBLIC_APP_NAME="The Book Shelf"
NEXT_PUBLIC_ADMIN_USERNAME="admin"
NEXT_PUBLIC_ADMIN_PASSWORD="admin123"
NEXT_PUBLIC_CURRENCY="BDT"
NEXT_PUBLIC_DELIVERY_FEE="100"
```

### 14.4 Post-Deployment
- Test all functionality in production
- Verify localStorage works correctly
- Test on multiple devices
- Check SEO meta tags
- Verify images load correctly
- Test checkout flow end-to-end

---

## 15. MAINTENANCE & FUTURE ENHANCEMENTS

### 15.1 Phase 2 Features (Out of scope for demo)
- **Payment Integration:** bKash, Nagad, Card payments
- **Email Notifications:** Order confirmation, shipping updates
- **User Reviews & Ratings:** Book reviews system
- **Wishlist:** Save books for later
- **Advanced Search:** Full-text search, fuzzy search
- **Analytics Dashboard:** Sales reports, popular books
- **Export Data:** CSV/Excel export for orders
- **Multi-language:** Bengali + English
- **Dark Mode:** Toggle theme
- **Social Login:** Google, Facebook login
- **Recommendation Engine:** "You may also like"
- **Inventory Alerts:** Email when stock low
- **Bulk Import/Export:** CSV upload for books
- **Discount/Coupon System:** Promotional codes
- **Loyalty Program:** Points system

### 15.2 Maintenance Tasks
- Regular data backup (export localStorage)
- Update dependencies
- Monitor for bugs
- User feedback collection
- Performance optimization

---

## 16. SUCCESS METRICS

### 16.1 Technical Metrics
- Page load time < 3 seconds
- Lighthouse score > 90
- Zero critical bugs
- 100% responsive across devices
- All CRUD operations functional

### 16.2 User Experience Metrics
- Intuitive navigation (user testing)
- Form completion rate > 80%
- Cart abandonment rate < 50%
- Mobile usability score > 90

### 16.3 Functional Completeness
- All user stories implemented
- All acceptance criteria met
- All validation rules working
- All error scenarios handled

---

## 17. ASSUMPTIONS & CONSTRAINTS

### 17.1 Assumptions
- Users have modern browsers with localStorage support
- Single admin user (no multi-admin support)
- Demo purposes only (no real transactions)
- Images hosted externally (Unsplash, placeholder)
- Single currency (BDT - Bangladeshi Taka)
- Single delivery fee (fixed rate)
- No tax calculation

### 17.2 Constraints
- **No Backend:** All data in localStorage
- **No Database:** Data lost on browser clear
- **No Real Payments:** Demo checkout only
- **No Email:** No notifications
- **localStorage Limits:** ~5-10MB per domain
- **Browser-dependent:** Data tied to browser/device
- **No Sync:** No cross-device synchronization
- **Security:** Client-side only (not production-ready)

### 17.3 Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| localStorage quota exceeded | High | Implement data cleanup, warn users |
| Data loss on browser clear | High | Export/import functionality |
| XSS vulnerabilities | Medium | React escaping, input sanitization |
| Poor performance with large data | Medium | Pagination, lazy loading |
| Browser compatibility issues | Low | Test on major browsers |
| Session hijacking | Low | Simple hash, demo only |

---

## 18. GLOSSARY

- **CRUD:** Create, Read, Update, Delete
- **SPA:** Single Page Application
- **SSR:** Server-Side Rendering
- **CSR:** Client-Side Rendering
- **localStorage:** Browser-based key-value storage
- **UUID:** Universally Unique Identifier
- **XSS:** Cross-Site Scripting
- **WCAG:** Web Content Accessibility Guidelines
- **COD:** Cash on Delivery
- **BDT:** Bangladeshi Taka (currency)

---

## 19. APPENDICES

### Appendix A: Color Palette
```
Primary:
- Black: #000000
- White: #FFFFFF

Grays:
- Gray-50: #F9FAFB
- Gray-100: #F3F4F6
- Gray-200: #E5E7EB
- Gray-300: #D1D5DB
- Gray-400: #9CA3AF
- Gray-500: #6B7280
- Gray-600: #4B5563
- Gray-700: #374151
- Gray-800: #1F2937
- Gray-900: #111827

Accents:
- Success: #10B981
- Error: #EF4444
- Warning: #F59E0B
- Info: #3B82F6
```

### Appendix B: Typography
```
Font Family:
- Primary: 'Inter', sans-serif
- Alternative: 'Poppins', sans-serif
- Mono: 'Fira Code', monospace

Font Sizes:
- xs: 0.75rem (12px)
- sm: 0.875rem (14px)
- base: 1rem (16px)
- lg: 1.125rem (18px)
- xl: 1.25rem (20px)
- 2xl: 1.5rem (24px)
- 3xl: 1.875rem (30px)
- 4xl: 2.25rem (36px)

Font Weights:
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
```

### Appendix C: Spacing Scale
```
Spacing:
- 0: 0
- 1: 0.25rem (4px)
- 2: 0.5rem (8px)
- 3: 0.75rem (12px)
- 4: 1rem (16px)
- 5: 1.25rem (20px)
- 6: 1.5rem (24px)
- 8: 2rem (32px)
- 10: 2.5rem (40px)
- 12: 3rem (48px)
- 16: 4rem (64px)
```

### Appendix D: Breakpoints
```
Mobile: 320px - 639px
Tablet: 640px - 1023px
Desktop: 1024px - 1279px
Large Desktop: 1280px+

Tailwind:
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px
```

### Appendix E: Sample Book Data (Detailed)

```javascript
// Fiction
{
  id: '1',
  title: 'The Alchemist',
  author: 'Paulo Coelho',
  isbn: '9780062315007',
  categoryId: '1',
  price: 450,
  stockQuantity: 25,
  description: 'Paulo Coelho\'s enchanting novel has already inspired millions of readers around the world to discover their own unique path in life. This is the magical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure as extravagant as any ever found.',
  coverImageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
  publisher: 'HarperOne',
  publishedDate: '1988-01-01',
  status: 'active',
  isFeatured: true,
  isBestSeller: true,
  createdAt: '2024-01-01T00:00:00Z'
}

// More books to be added following similar pattern
```

---

## 20. APPROVALS

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner | | | |
| Lead Developer | | | |
| Designer | | | |
| Stakeholder | | | |

---

**Document Version History:**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | January 2025 | Development Team | Initial PRD creation |

---