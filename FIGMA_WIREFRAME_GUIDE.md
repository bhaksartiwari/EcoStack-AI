# EcoStock AI — Figma Wireframe Guide

Low-fidelity wireframe plan for the five core screens.
Use this document to recreate the wireframes in Figma, then export the file as a PDF for the Week 2 submission.

**Wireframe conventions:** grey boxes for content blocks, `TEXT` for placeholder copy, simple rectangles for buttons/inputs, no decorative colours.

**Branding note:** In the real UI the primary colour is emerald green and the secondary is dark navy. For wireframes, keep everything grey.

---

## Screen 1 — Home (`/`)

**Layout:** single column, max width ~1200px, centred.

- **Navbar (top, full width, sticky):**
  - Left: logo box (leaf icon) + "EcoStock AI" text
  - Centre: nav links — Home, Dashboard, Inventory, AI Assistant, About
  - Right: "Login" text button + "Get Started" filled button
  - Mobile: hamburger icon replaces centre links + auth buttons
- **Hero section:**
  - Left column (60%): badge pill, H1 headline "Manage Smarter. Waste Less. Grow More.", description paragraph, two buttons ("Get Started" primary, "Explore Dashboard" secondary)
  - Right column (40%): product preview card containing a 2×2 grid of mini stat boxes + a progress bar
- **Intro section:** H2 + paragraph, then a row of 4 stat cards (Total Products, Total Sales, Low Stock, Recycling)
- **Features section (grey band):** H2 + subtext, then 3×2 grid of feature cards (icon box + title + text)
- **How It Works:** H2, then 3 columns — step number, title, text
- **AI & Sustainability band (dark):** two columns — left: AI insights text + button; right: sustainability checklist card
- **CTA section:** centred rounded banner with heading, text, "Get Started Free" button
- **Footer (full width, dark):** 4 columns — branding+about, Quick Links, Features list, Contact info; bottom copyright bar

---

## Screen 2 — Dashboard (`/dashboard`)

**Layout:** full-width content area, max width ~1200px.

- **Navbar:** same as Home.
- **Page header:** "Dashboard" H1 + welcome subtitle line.
- **Stat cards row:** 6 cards across on desktop (Total Products, Total Sales, Low Stock, Near Expiry, AI Predictions, Recycling); wraps to 3×2 on tablet, 2×2 / 1-col on mobile.
- **Row 2 (two-thirds / one-third split):**
  - Left (2/3): "Sales Overview" card — 7-day bar chart (CSS bars, day labels, ₹ values)
  - Right (1/3): "AI Demand Preview" card — list of 3 products with stock-vs-needed bars
- **Row 3 (two equal columns):**
  - Left: "Recent Transactions" card — list rows (txn id, items, time, amount)
  - Right: "Top-Selling Products" card — ranked list with revenue
- **Footer:** same as Home.

---

## Screen 3 — Inventory (`/inventory`)

**Layout:** full-width content area, max width ~1200px.

- **Navbar:** same as Home.
- **Page header row:** left = "Inventory" H1 + product count subtitle; right = "Add Product" primary button (plus icon).
- **Toolbar row:**
  - Left: search input with magnifier icon, full width on mobile
  - Right: horizontal scrollable category filter pills (All, Grains, Dairy, Grocery, Cooking Oil, Snacks, Bakery); active pill is dark navy
- **Product table card:**
  - Header row: Product | Category | Quantity | Price | Expiry | Status
  - Rows: 10 sample products (rice, milk, sugar, atta, oil, salt, curd, noodles, biscuits, bread)
  - Status column: pill badges — In Stock (green), Low Stock (amber), Out of Stock (red)
  - Empty state: icon + "No products match your search or filter"
- Table scrolls horizontally on small screens.
- **Footer:** same as Home.

---

## Screen 4 — Login / Sign Up (`/login`)

**Layout:** centred single card on a light grey background, card max width ~420px.

- **Navbar:** same as Home.
- **Branding block (above card, centred):** leaf logo + "EcoStock AI" wordmark + subtitle line.
- **Card:**
  - Top: segmented toggle — "Login" | "Sign Up"
  - Email field (icon + input)
  - Password field (icon + input + show/hide eye toggle); "Forgot password?" link right-aligned (login mode only)
  - Shop name field (sign-up mode only)
  - Primary submit button — full width ("Login" / "Create Account")
  - Bottom text link to switch mode
- Small note under card: "JWT authentication will be connected once the backend is ready."
- **Footer:** same as Home.

---

## Screen 5 — AI Assistant (`/ai-assistant`)

**Layout:** two-column on desktop (chat 2/3, sidebar 1/3); stacks on mobile.

- **Navbar:** same as Home.
- **Page header:** "AI Assistant" H1 + subtitle.
- **Chat panel (left, 2/3):**
  - Chat header bar: bot avatar + "EcoStock Assistant" + status line "Prototype mode"
  - Message area: scrollable, min-height ~420px — assistant bubbles left (white, rounded), user bubbles right (green)
  - Suggested questions row: 4 pill buttons above input
  - Input bar: text field + circular send button
- **Sidebar (right, 1/3):**
  - "AI Insights Preview" card — 3 colour-coded insight rows (amber/green/grey)
  - "Demand Prediction" card — product list with predicted units/week + footnote
- **Footer:** same as Home.

---

## Shared elements checklist

- [ ] Navbar identical on all 5 screens (sticky top, logo left, links centre, Login + Get Started right, hamburger on mobile)
- [ ] Footer identical on all 5 screens (4 columns + copyright)
- [ ] Primary buttons: emerald green · Secondary buttons: white with grey border · Active nav link: light green background
- [ ] Cards: white background, 1px grey border, rounded corners, no heavy shadows
- [ ] Text colours: headings dark navy/charcoal, body grey, accents emerald
