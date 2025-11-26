# Design Guidelines: Fresh Produce E-Commerce dengan WhatsApp Integration

## Design Approach
**Reference-Based Approach** inspired by Sayurbox.com, Tanihub, and modern fresh produce e-commerce platforms. Focus on clean, trustworthy design that showcases products beautifully while maintaining simplicity for quick WhatsApp conversion.

## Core Design Principles
1. **Fresh & Clean**: Emphasize product freshness through crisp photography and ample whitespace
2. **Mobile-First**: Indonesian market is predominantly mobile - optimize for small screens
3. **Fast Conversion**: Streamlined path from browsing to WhatsApp checkout
4. **Trust Building**: Clear pricing, product quality indicators, delivery information

## Typography
- **Primary Font**: 'Plus Jakarta Sans' (modern, friendly, professional)
- **Hierarchy**:
  - Hero/H1: text-4xl md:text-5xl font-bold
  - Section Headers/H2: text-2xl md:text-3xl font-semibold
  - Product Names/H3: text-lg md:text-xl font-semibold
  - Body Text: text-base
  - Small Text (prices, descriptions): text-sm

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Container: max-w-7xl mx-auto px-4 md:px-6
- Section Padding: py-12 md:py-16
- Card Padding: p-4 md:p-6
- Grid Gaps: gap-4 md:gap-6

## Component Library

### Navigation
- Sticky header with logo, search bar, cart icon with badge counter
- Mobile: Hamburger menu with category links
- Desktop: Horizontal category navigation
- Floating WhatsApp button (bottom-right, z-50)

### Hero Section
- Full-width banner with lifestyle image showcasing fresh produce
- Overlay: Semi-transparent gradient for text readability
- Content: Bold headline "Sayur & Buah Segar Langsung dari Petani", value proposition, CTA button
- Height: h-[400px] md:h-[500px]

### Product Grid
- Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Product Cards:
  - Square product image with rounded corners (rounded-lg)
  - Product name, weight/unit
  - Price prominent (text-xl font-bold)
  - "Tambah ke Keranjang" button (full-width)
  - Subtle shadow on hover for depth

### Shopping Cart
- Slide-in drawer from right (mobile) or fixed sidebar (desktop)
- Cart items: Image thumbnail, name, quantity controls (+/-), subtotal, remove button
- Sticky footer: Total price + "Pesan via WhatsApp" CTA
- Empty state: Illustration with encouraging message

### Category Filters
- Horizontal scrollable pills on mobile
- Grid layout on desktop
- Active state: Filled background with accent color
- Categories: Sayuran, Buah-buahan, Herbs, Paket Hemat

### Product Detail Modal/Page
- Large product image gallery (swipeable on mobile)
- Product information: Name, price, weight, description, freshness indicator
- Quantity selector with stock indicator
- Add to cart CTA (prominent, full-width on mobile)

### WhatsApp Checkout Flow
- Button text: "Pesan via WhatsApp" with WhatsApp icon
- Pre-formatted message template with: Customer name, product list, quantities, total
- Clear call-out: "Kami akan konfirmasi pesanan Anda via WhatsApp"

### Trust Elements
- Delivery information cards (Same-day delivery, Fresh guarantee)
- Icons for features: Free delivery threshold, Quality guarantee, Secure payment
- Minimal testimonial section (2-3 customer photos with short quotes)

### Footer
- Contact information (WhatsApp, Email, Operating hours)
- Quick links (Cara Pesan, Area Pengiriman, FAQ)
- Social media links
- Newsletter signup (optional email capture)

## Images
**Essential Images**:
1. **Hero Image**: Fresh vegetables and fruits in wicker basket, bright natural lighting, on wooden table or kitchen counter. Lifestyle photography showing quality and freshness.
2. **Product Images**: Clean white background product shots for each item (vegetables, fruits). Square aspect ratio, consistent lighting.
3. **Trust Section Icons/Images**: Delivery truck, quality badge, fresh produce close-ups
4. **Empty Cart State**: Simple illustration of empty basket/bag

## Color Strategy Note
Visual treatment to be determined separately. Focus on layout, spacing, and component structure with fresh produce aesthetic in mind.

## Accessibility
- Clear focus states on all interactive elements
- Sufficient contrast for text over images (use overlays)
- Touch targets minimum 44px for mobile
- Semantic HTML structure
- Alt text for all product images

## Mobile Optimization
- Bottom navigation for key actions (Home, Categories, Cart, Account)
- Sticky "Pesan via WhatsApp" button when cart has items
- Optimized image loading (lazy load below fold)
- Simplified forms (minimal required fields)
- One-tap WhatsApp integration

## Key Interactions
- Add to cart: Smooth animation + cart badge counter update
- Quantity controls: Immediate visual feedback
- Cart drawer: Slide animation from right
- Product cards: Subtle lift on hover (desktop only)
- Minimize animations overall for performance