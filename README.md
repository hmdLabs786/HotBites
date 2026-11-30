# Hot Bites — Spice Up Your Bites 🌶️🔥

Multi-page restaurant ordering e-commerce web application for **Hot Bites**, located in **Nazimabad No. 5, Karachi** (+92 309 2792622).

---

## 🚀 Phase 1 Implementation Summary
- Modern React 18 + Vite + Tailwind CSS + React Router v6
- Matte Black (`#0B0B0B`), Charcoal (`#161616`), Fiery Orange (`#FF5500`), and Vibrant Yellow (`#FFB800`) brand palette
- Plus Jakarta Sans & Inter typography
- Reusable UI kit: `Button`, `Badge`, `Card`
- Base Layout, Sticky Glassmorphic Navbar, and Footer

---

## 🔥 Phase 2 Implementation Summary

Phase 2 elevates the menu catalog, introduces the flagship product detail page, and implements a real-time interactive Add-to-Cart feedback system:

### 1. Visual Polish & Image Fallback Protection
- **`FoodImage.jsx` Component**: Robust image wrapper with automatic loading skeleton and seamless fallback to `FALLBACK_FOOD_IMAGE` so broken food images never occur.
- **Curated Photography**: High-definition Karachi and Pakistani culinary photography for burgers, live-charcoal BBQ, desi woks, clay-pot Handis, basmati Biryani, chilled drinks, and tandoori naans.
- **Hot Deals & Value Combos**: Added high-value combo platters (`Midnight Zinger Craver Deal`, `Karahi Dawat Family Feast`, `Grand BBQ Platter`, `Biryani Cravers Twin Combo`) with savings tags and original price strikethroughs.

### 2. Enhanced Menu Catalog (`/src/pages/Menu.jsx`)
- **Sticky Sub-Navigation Bar**: Sticks cleanly below the main header as customers scroll, with smooth horizontal scrolling on mobile and arrow navigation on desktop.
- **Multi-faceted Filtering**: Seamlessly combines live keyword search, category tabs (including `🔥 Hot Deals`), heat level selector (`All`, `Mild`, `Medium`, `Hot`, `Fiery`), and sorting (`Price Low/High`, `Rating`).
- **Rich Product Cards**: Visual indicators for Preparation Time (`⏱️ 20-25 mins`), Spice Level flames, Hot Deal tags, starting prices in Rs., "Customize" route link, and working "Quick Add" buttons.

### 3. Flagship Product Detail Experience (`/src/pages/ProductDetail.jsx`)
- **Rich 2-Column Showcase**:
  - **Left**: Large photography showcase with glowing ember border, category/time tags, and Karachi kitchen rating pill.
  - **Right**: Title, mouth-watering description, live dynamic PKR price calculation, and 5 interactive customization controls:
    1. **Portion / Size Selector**: Dynamically calculates base price offsets (e.g. Half vs Full Kg, Single vs Double).
    2. **Spice Level Customizer**: 4 heat tiers (Mild, Medium, Hot & Spicy, Extra Fiery 🔥) to override standard spice.
    3. **Add-Ons Checkboxes**: Live price addition for dips, cheese slices, extra tandoori naans, and raitas.
    4. **Special Instructions**: Direct line for chef notes (e.g., "Less oil, extra chat masala").
    5. **Quantity Stepper & CTA**: Live total recalculation with prominent "Add to Order — Rs. [Total]" button.
- **"Complete Your Meal" (Frequently Ordered With)**: Bottom carousel offering 1-click add buttons for naans, raitas, and chilled beverages.

### 4. Customization-Aware Cart & Toast Notifications
- **Granular Line Items**: `CartContext` differentiates distinct customizations (e.g., Half Mild Karahi vs. Full Extra Fiery Karahi) as separate entries without overwriting.
- **Sleek Toast Notification**: Dark & orange notification card sliding up in the bottom-right corner displaying item thumbnail, customization summary, line price, and instant "View Cart" CTA.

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
