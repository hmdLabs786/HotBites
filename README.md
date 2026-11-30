# Hot Bites — Spice Up Your Bites 🌶️🔥

Multi-page restaurant ordering e-commerce web application for **Hot Bites**, located in **Nazimabad No. 5, Karachi** (+92 309 2792622).

---

## 🚀 Phase 1 Implementation Summary

Phase 1 establishes a scalable architecture, theme tokens, structured Karachi menu dataset, React Router multi-page navigation, and core responsive layout shells:

### 1. Project Architecture & Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS with custom flame/ember palette & glassmorphism utilities
- **Routing**: React Router v6 with true multi-page routing
- **State Management**: `CartContext` with `localStorage` persistence
- **Icons**: Lucide React

### 2. Brand Theme & Styling
- **Primary Backgrounds**: Deep Matte Black (`#0B0B0B`) & Charcoal (`#161616`)
- **Accents**: Fiery Orange (`#FF5500`) & Vibrant Yellow (`#FFB800`) with ember gradient utilities
- **Typography**: Plus Jakarta Sans / Poppins for headings, Inter for body copy
- **UI System**:
  - `Button` (Primary Ember, Secondary, Outline, WhatsApp, Danger)
  - `Badge` (Spice level flames, Popular/Bestseller, Categories)
  - `Card` (Matte surface with glowing border hover effect)

### 3. Structured Karachi Menu Dataset (`/src/data/menuData.js`)
All items in PKR (Rs.) with spice levels, portions/variants, and add-on options across the 7 required categories:
1. **Fast Food**: Zinger Burgers, Beef Burgers, Club Sandwiches, Crispy Broast, Loaded Fries
2. **BBQ**: Chicken Tikka, Malai Boti, Reshmi Kabab, Beef Bihari Boti, Seekh Kabab, Grand BBQ Platter
3. **Karahi**: Chicken Karahi, Mutton Karahi, White Karahi (Half/Full Kg variants)
4. **Handi**: Makhni Handi, Paneer Reshmi Handi, Boneless Handi (Half/Full Handi variants)
5. **Biryani**: Spicy Chicken Biryani, Beef Nalli Biryani, Tikka Biryani (Single/Double plate variants)
6. **Cold Drinks**: Pepsi, 7Up, Mirinda, Sting, Mineral Water (Regular/1.5L variants)
7. **Sides & Extras**: Roghni Naan, Garlic Naan, Plain Roti, Mint Raita, Zeera Raita, Green Salad

### 4. Routing & Pages Setup
- `/` — **Home**: Hero section, stats strip, 7-category preview grid, Today's Hot Picks, brand value pillars, late-night CTA
- `/menu` — **Menu**: Live search, category tabs, spice level selector, sorting, and menu cards
- `/product/:id` — **Product Detail**: High-res imagery, portion variant picker, add-on checkboxes, dynamic price calculation, and Cart additions
- `/cart` — **Cart**: Line-item breakdown, quantity modifiers, Karachi delivery fee rules, and checkout CTA
- `/checkout` — **Checkout**: Clean architecture shell with Karachi address form (Nazimabad sectors) and COD selector
- `/contact` — **Contact**: Nazimabad No. 5 branch address, helpline (+92 309 2792622), 12 PM - 3 AM timings, and WhatsApp chat link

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
