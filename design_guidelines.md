# Design Guidelines: One Dollar Store E-Commerce Platform

## Design Approach

**Reference-Based Approach**: Inspired by Daraz Pakistan's vibrant e-commerce UX combined with Dollar Tree's clean, value-focused layouts. This creates a trustworthy shopping experience tailored for the Pakistani market while maintaining clear "$1" value proposition throughout.

**Key Principles:**
- Value-forward design with prominent pricing displays
- Trust-building through professional polish and clear information
- Mobile-first approach optimized for Pakistani smartphone users
- Clean, uncluttered product grids that let items speak for themselves

## Typography

**Font Families:**
- **Primary**: Poppins (headings, CTAs, pricing) - weights 400, 500, 600, 700
- **Secondary**: Open Sans (body text, descriptions) - weights 400, 600

**Hierarchy:**
- Hero headlines: Poppins 700, 3xl-5xl
- Section headings: Poppins 600, 2xl-3xl
- Product names: Poppins 600, lg-xl
- Price tags: Poppins 700, 2xl-4xl (oversized for impact)
- Body text: Open Sans 400, base-lg
- Buttons/CTAs: Poppins 600, base-lg

## Colors

**Exact Palette (as specified):**
- **Primary Orange**: #E67E22 - CTAs, headers, active states
- **Success Green**: #27AE60 - confirmations, trust badges, "In Stock" indicators
- **Golden Yellow**: #F39C12 - accent highlights, promotional badges
- **Vibrant Red**: #E74C3C - "$1" price tags, sale indicators, urgent CTAs
- **White**: #FFFFFF - backgrounds, cards
- **Dark Slate**: #2C3E50 - primary text, icons
- **Neutral Gray**: #95A5A6 - secondary text, borders

## Layout System

**Spacing Units:** Tailwind classes p-4, p-6, p-8, p-12, p-16, p-20
- Maintain consistent vertical rhythm with 12-16 units between major sections
- Card padding: p-4 to p-6
- Button padding: px-6 py-3 to px-8 py-4

**Grid System:**
- Products: grid-cols-2 (mobile), grid-cols-3 (tablet), grid-cols-4 (desktop)
- Container max-width: max-w-7xl with px-4 md:px-6 lg:px-8
- Gap spacing: gap-4 (mobile), gap-6 (desktop)

## Component Library

### Navigation
- Sticky header with white background, subtle shadow
- Logo left, search bar center (prominent), cart/account icons right
- Mobile: hamburger menu with full-screen overlay
- Category nav bar below with horizontal scroll on mobile

### Product Cards
- Clean white cards with subtle border (1px, gray-200)
- Product image at top (square aspect ratio, 1:1)
- "$1" badge: vibrant red (#E74C3C) circle overlay on top-right of image, large bold text
- Product name below image (Poppins 600)
- Brief description (Open Sans 400, text-sm, gray-600)
- "Add to Cart" button: primary orange, full-width, rounded-lg
- Hover: subtle lift shadow (shadow-lg transition)

### Shopping Cart
- Sliding drawer from right (desktop) or full-page (mobile)
- Item rows with thumbnail, name, quantity selector, remove button
- Quantity controls: minus/plus buttons with center number display
- Subtotal, delivery, total clearly separated with green success color for savings
- Large orange checkout button at bottom

### Checkout Flow
- Multi-step progress indicator (green checkmarks for completed steps)
- Form sections with clear labels, floating labels on inputs
- Input fields: rounded-lg, border-2 on focus (orange), generous padding
- Order summary sidebar (sticky on desktop)
- Trust badges below payment section (secure payment, delivery guarantee)

### Admin Panel
- Sidebar navigation with dark slate (#2C3E50) background, white text
- Data tables with alternating row colors for readability
- Action buttons (edit/delete) with icon + text
- Product upload with drag-drop zone (dashed border, golden yellow on hover)
- Status badges: green (active), gray (inactive), red (out of stock)

### Trust Elements
- Free delivery badge (green with truck icon)
- Secure payment icons (card logos, SSL badge)
- Customer support contact (WhatsApp number prominent for Pakistan market)
- Return policy clearly stated
- Urdu language support toggle

## Images

### Hero Section
**Large hero image**: Full-width banner showcasing colorful product assortment in organized display bins (Dollar Tree style). Image should convey abundance, value, and variety.
- Dimensions: 1920x600px (desktop), maintain 16:9 aspect ratio
- Overlay: Semi-transparent dark gradient (bottom to top, 40% opacity)
- Hero text overlaid: "Everything Just Rs. 100!" (converted from $1 for local relevance) in Poppins 700, white text
- CTA buttons with backdrop blur effect (blur-md, white/20 background)

### Product Images
- Square format (600x600px minimum)
- White or light neutral background
- Multiple angles where applicable (3-4 images per product)
- Lifestyle shots showing products in use

### Category Banners
- Rectangular banners for each category (kitchen, home, toys, etc.)
- 1200x400px with product collages
- Colored overlay matching category (using accent colors from palette)

### Trust Section
- Payment method logos (JazzCash, Easypaisa, credit cards)
- Delivery partner logo if applicable
- Small icon graphics for features (24-hour delivery, quality guarantee)

**Image Placement:**
- Hero: Homepage top
- Category banners: Below hero, 2-column grid
- Product images: Grid layout throughout catalog
- Trust badges: Footer and checkout page
- About section: Team photo or store front (if applicable)