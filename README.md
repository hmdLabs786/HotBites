# Hot Bites — Spice Up Your Bites 🌶️🔥

A high-performance, multi-page restaurant ordering e-commerce web application for **Hot Bites**, situated in **Nazimabad No. 5, Karachi** (Helpline & WhatsApp: `+92 309 2792622`).

Built with **React 18**, **Vite**, **Tailwind CSS**, and **React Router v6**, designed with a deep matte black and fiery ember aesthetic tailored for Karachi's vibrant food scene.

---

## 📑 Feature Breakdown by Phase

### 🚀 Phase 1: Architecture, Layout & Theme System
- **Tech Stack**: Modern React 18 + Vite + Tailwind CSS + React Router v6.
- **Brand Palette**: Deep Matte Black (`#0B0B0B`), Charcoal (`#161616`), Fiery Orange (`#FF5500`), and Vibrant Yellow (`#FFB800`).
- **Typography**: Plus Jakarta Sans for bold headings and Inter for clean body copy.
- **UI Kit**: Reusable accessible components (`Button`, `Badge`, `Card`, `FoodImage`).
- **Layout Architecture**: Sticky glassmorphic Navbar with cart badge, comprehensive Footer with branch timings and Google Maps coordinates, and dynamic routes.

---

### 🔥 Phase 2: Catalog Elevation & Dynamic Customization
- **Resilient Image Pipeline**: `FoodImage.jsx` wrapper with shimmer loading state and automatic fallback to prevent broken food images.
- **Sticky Category Sub-Nav**: Smooth horizontal-scrolling category bar anchored beneath the main Navbar with active fiery orange highlights.
- **Full Karachi Menu Catalog**: Authentic items across 7 categories:
  1. Fast Food (Zinger, Beef Gourmet Burgers, Club Sandwiches, Crispy Broast, Loaded Fries)
  2. Charcoal BBQ (Chicken Tikka, Malai Boti, Reshmi Kabab, Bihari Boti, Seekh Kabab, BBQ Platter)
  3. Karahi (Chicken, Mutton, White Karahi with Half/Full Kg pricing)
  4. Handi (Makhni Handi, Paneer Reshmi Handi, Boneless Handi)
  5. Biryani (Spicy Chicken Biryani, Beef Nalli Biryani, Tikka Biryani)
  6. Cold Drinks & Refreshers (Pepsi, 7Up, Mirinda, Sting, Mineral Water)
  7. Sides & Tandoor (Roghni Naan, Garlic Naan, Plain Roti, Mint & Zeera Raita, Salad)
- **Flagship Two-Column Product Detail (`/product/:id`)**:
  - Live PKR price recalculation based on selected size/portion and add-ons.
  - Heat level selector: Mild, Medium, Hot, and Extra Fiery 🔥.
  - Optional extras (Cheese, Garlic Mayo Dip, Roghni Naan, Raita).
  - Special kitchen instructions input field.
  - "Complete Your Meal" one-click cross-sell recommendations.
- **Customization-Aware Cart State**: Line items with different customizations (portion, spice, add-ons) are treated as distinct cart items with interactive toast feedback.

---

### 🛒 Phase 3: Cart, Validated Checkout & WhatsApp Dispatch
- **Full-Featured Cart Page (`/cart`)**:
  - Itemized breakdowns with image thumbnail, size, heat pill, extras, and kitchen notes.
  - Quantity steppers, line-item removal, and a modal confirmation for "Clear Cart".
  - Karachi Free Delivery progress bar (threshold: Rs. 2,000) with dynamic remaining amount.
  - Promo code engine with working vouchers (`HOTBITES10`, `NAZIMABAD`, `SPICY50`).
- **Strict Real-Time Checkout Validation (`/checkout`)**:
  - Route guard redirecting empty carts to `/menu`.
  - Toggle between **Home Delivery** (Karachi-wide) and **Self-Pickup** (Nazimabad No. 5 branch).
  - Strict validation for Full Name, Pakistani Mobile Numbers (`03XX-XXXXXXX`, `03XXXXXXXXX`, `+923XXXXXXXXX`), Karachi sector selector, and minimum 12-character street address/landmark.
  - Payment modes: Cash on Delivery / Counter Cash, or Direct Bank Transfer (Meezan Bank, EasyPaisa, JazzCash).
- **Automated WhatsApp Order Receipt System**:
  - Generates verifiable order ID (`#HB-XXXX`).
  - Pre-filled WhatsApp dispatch URL directed to `+92 309 2792622` containing the full itemized order receipt, customer details, and total.
  - Print-friendly receipt layout with white background and black typography for physical receipts.

---

### ✨ Phase 4: Polish, Animations, Security Hardening & Local SEO
- **Hardware-Accelerated UI/UX Animations**:
  - Floating ember aura background effects (`animate-float`, `animate-pulseGlow`).
  - Smooth page-top scroll restoration on route changes via `ScrollToTop.jsx`.
  - Tactile micro-interactions (`active:scale-95` on buttons, animated cart counter bounce on quantity changes).
  - Themed 404 page (`/src/pages/NotFound.jsx`) with quick links back to menu categories.
- **Frontend Security Hardening**:
  - `/src/utils/sanitize.js`: Strips HTML tags, script vectors, and enforces length caps across all customer inputs (name, address, phone, instructions, promo codes).
  - Resilient `localStorage` & `sessionStorage` helper functions (`safeGetStorage`, `safeSetStorage`) with JSON schema validation to prevent corrupted storage crashes.
  - All external links (`wa.me`, `tel:`, social icons) protected with `rel="noopener noreferrer"`.
- **Local Karachi Restaurant SEO & Metadata**:
  - `index.html` configured with Open Graph tags, Twitter Card tags, canonical URL, and theme color `#0B0B0B`.
  - Schema.org `Restaurant` JSON-LD structured data embedded with address in Nazimabad No. 5, operating hours (12:00 PM – 3:00 AM daily), telephone, cuisine types, and geolocation coordinates.
  - Dynamic `usePageTitle.js` hook updating document title and meta description per route.
- **Production SPA Routing Configuration**:
  - `vercel.json` rewrite configuration for Vercel deployment.
  - `public/_redirects` rule for Netlify single-page routing.

---

### ⚡ Phase 5: Gen-Z QSR Flagship Overhaul (KFC / Shake Shack Style)
- **Bold Display Typography**:
  - Integrated `'Anton'`, `'Archivo Black'`, `'Syne'`, and `'Space Grotesk'` from Google Fonts.
  - Huge tight-tracked display headlines (`font-display`, `tracking-tight`, clamp scaling).
- **Bespoke Custom Brand Logo (`BrandLogo.jsx`)**:
  - Precision SVG geometric monogram combining stylized **"HB"** letterforms, flame crest, circular bite-mark cutout, and dynamic speed-lines in Fiery Orange (`#FF5500`) and Electric Yellow (`#FFB800`).
- **Edge-to-Edge Full-Bleed Kinetic Studio Hero**:
  - Dark studio aesthetic (`#080808`) with radial spotlighting behind hero dishes.
  - Oversized background typography watermark shifting horizontally on scroll via Framer Motion `useScroll` + `useTransform`.
  - Layered floating hero food showcase with interactive spring-smoothed 3D mouse tilt and parallax depth.
- **Infinite Angled Kinetic Ticker Strip**:
  - Tilted high-energy marquee scrolling continuously with Karachi food highlights.
- **KFC-Style Visual Category Tiles**:
  - Deep matte `#121212` cards with pop-out food imagery (`scale-110 -rotate-3` on hover) and bold typography.
- **Modern McDonald's Style Digital Kiosk Menu**:
  - Sticky sub-nav with glowing pills and deal counters.
  - Tactile kiosk product tiles with dynamic spring-animated `+ Add` button.
- **High-Contrast CTA Banner**:
  - Fixed white-on-white button contrast issues with bold black and verified WhatsApp green buttons.

---

## 📁 Project Structure

```
HotBites/
├── public/
│   ├── _redirects               # SPA redirect rule for Netlify
│   └── favicon.svg              # Hot Bites flame icon
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx       # Karachi branch details, timings & map info
│   │   │   ├── Layout.jsx       # Master layout wrapper with header & footer
│   │   │   ├── Navbar.jsx       # Glassmorphic header with animated cart badge
│   │   │   └── ScrollToTop.jsx  # Route change scroll-to-top handler
│   │   └── ui/
│   │       ├── Badge.jsx        # Spice, status & offer badges
│   │       ├── BrandLogo.jsx    # Bespoke HB monogram & SVG flame brand mark
│   │       ├── Button.jsx       # Primary & outline buttons with tactile feedback
│   │       ├── Card.jsx         # Dark card container with ember hover border
│   │       └── FoodImage.jsx    # Image loader with placeholder fallback
│   ├── context/
│   │   └── CartContext.jsx      # Safe persistent cart state & promo code engine
│   ├── data/
│   │   └── menuData.js          # Karachi menu catalog, promos & restaurant info
│   ├── pages/
│   │   ├── Cart.jsx             # Cart breakdown, voucher input & delivery meter
│   │   ├── Checkout.jsx         # Strict validated checkout form & receipt generator
│   │   ├── Contact.jsx          # Location, helpline, timings & message form
│   │   ├── Home.jsx             # Hero showcase, deal banner, category grid & reviews
│   │   ├── Menu.jsx             # Catalog with sticky sub-nav, search & filters
│   │   ├── NotFound.jsx         # Branded dark-fire 404 page
│   │   └── ProductDetail.jsx    # Customized 2-column dish showcase
│   ├── utils/
│   │   ├── sanitize.js          # XSS sanitization & safe storage helpers
│   │   └── usePageTitle.js      # Dynamic SEO page title & meta hook
│   ├── App.jsx                  # Main router and route definitions
│   ├── index.css                # Tailwind directives, ember glows & print CSS
│   └── main.jsx                 # React root render
├── index.html                   # HTML entry with Schema.org JSON-LD & SEO meta
├── package.json                 # Project dependencies & build scripts
├── tailwind.config.js           # Custom fire/ember colors & keyframes
├── vercel.json                  # SPA routing configuration for Vercel
└── vite.config.js               # Vite bundler configuration
```

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/HotBites.git

# Navigate into project directory
cd HotBites

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 📍 Restaurant Details

- **Brand**: Hot Bites
- **Tagline**: Spice Up Your Bites 🌶️
- **Location**: Plot 3-B, Commercial Area, Nazimabad No. 5, Karachi, Sindh, Pakistan
- **Helpline / WhatsApp**: [+92 309 2792622](https://wa.me/923092792622)
- **Timings**: 12:00 PM – 03:00 AM Daily (Open 7 Days a Week)
