# Hot Bites — Spice Up Your Bites 🌶️🔥

Multi-page restaurant ordering e-commerce web application for **Hot Bites**, located in **Nazimabad No. 5, Karachi** (+92 309 2792622).

---

## 🚀 Phase 1: Architecture & Layout
- Modern React 18 + Vite + Tailwind CSS + React Router v6
- Matte Black (`#0B0B0B`), Charcoal (`#161616`), Fiery Orange (`#FF5500`), and Vibrant Yellow (`#FFB800`) brand palette
- Plus Jakarta Sans & Inter typography
- Reusable UI kit: `Button`, `Badge`, `Card`
- Base Layout, Sticky Glassmorphic Navbar, and Footer

---

## 🔥 Phase 2: Catalog Elevation & Product Detail
- **`FoodImage.jsx` Component**: Robust image wrapper with loading shimmer and automatic fallback to `FALLBACK_FOOD_IMAGE` so broken food images never occur.
- **Sticky Sub-Navigation Bar**: Seamless category navigation below header with smooth horizontal scrolling.
- **Flagship Two-Column Product Detail**: Dynamic live PKR pricing, portion/size selector, spice level customizer (Mild, Medium, Hot, Extra Fiery 🔥), add-ons checkboxes, special kitchen instructions, and "Complete Your Meal" 1-click add recommendations.
- **Customization-Aware Line Items & Toast Notification**: Distinct customizations stored as unique items and confirmed with bottom-right dark & orange Toast card.

---

## 🛒 Phase 3: E-Commerce Cart, Validated Checkout & Automated WhatsApp Receipt

### 1. Full-Featured Cart Page (`/cart`)
- **Detailed Line-Item Breakdown**: Displays food thumbnail, dish title, portion, spice flame pill, extras/add-ons list, and special kitchen instructions.
- **Quantity & Removal Controls**: Instant (+ / -) stepper, individual item delete, and a modal confirmation for "Clear All Items".
- **Voucher / Promo Code Engine**:
  - `HOTBITES10`: 10% discount off subtotal.
  - `NAZIMABAD`: 100% off delivery fee (Free Delivery anywhere in Karachi).
  - `SPICY50`: Flat Rs. 50 off on orders above Rs. 500.
  - Clear success/error feedback alerts and clickable test tags.
- **Smart Karachi Delivery Fee Progress Bar**:
  - Live progress meter towards the Rs. 2,000 threshold.
  - Displays *"Add Rs. [X] more for FREE Delivery!"* with animated ember gradient bar.
  - Unlocks free delivery automatically above Rs. 2,000 or with the `NAZIMABAD` code.

### 2. Strict Checkout Flow & Validation (`/checkout`)
- **Route Guard**: Redirects to `/menu` or displays empty state if the cart has no items and no active receipt.
- **Order Type Selector**: Toggle between **Home Delivery** (Karachi-wide, 30–45 mins) and **Self-Pickup** (Plot 3-B, Nazimabad No. 5, 20–25 mins, Rs. 0 delivery fee). Automatically adapts address requirements.
- **Strict Real-Time Validation**:
  - **Full Name**: Minimum 3 characters, letters and spaces only.
  - **Pakistani Mobile Number**: Strict 11-digit regex test (`03XX-XXXXXXX`, `03XXXXXXXXX`, `+923XXXXXXXXX`) with whitespace/hyphen normalization.
  - **Alternate Phone (Optional)**: Validated against Pakistani mobile pattern if entered and must not duplicate primary phone.
  - **Delivery Area / Sector**: Required dropdown covering Karachi sectors (Nazimabad No. 1–5, North Nazimabad, Federal B Area, Gulshan, DHA, etc.).
  - **Complete Street Address & Landmark**: Minimum 12 characters required to prevent incomplete rider addresses.
  - **Payment Options**: Cash on Delivery (COD) / Counter Cash or Online Transfer (EasyPaisa / JazzCash / Meezan Bank) with official account details.

### 3. Order Confirmation & Automated WhatsApp Receipt
- **Unique Order Reference ID**: Generates verifiable ID (e.g., `#HB-8472`).
- **Persistent State**: Receipt preserved in `sessionStorage` across page refreshes.
- **Automated WhatsApp Order Dispatch**: Primary button opens `wa.me/923092792622` with pre-filled, cleanly structured message including Order ID, Customer Name, Phone, Address/Pickup, itemized dishes with all customizations, subtotal, discount, delivery fee, and grand total.
- **Print Optimization**: Secondary "Print / Save Receipt" button triggering `window.print()` with clean white-background CSS formatting.

---

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Production build
npm run build
```
