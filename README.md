# SK Mobiles — E-Commerce Demo Website

A responsive, frontend-only landing page and e-commerce demo built for **SK Mobiles** using plain **HTML, CSS, and JavaScript** (no frameworks, no build step).

## Features

### Landing Page (`index.html`)
- Sticky black navbar with bold **SK Mobiles** branding (yellow & white with black outline)
- Hero section with store background, storefront preview, trust highlights, and **Get Started** button straight to the shop
- **About Us** section with store photo and key stats
- **Our Collaborators** section showcasing bank & finance EMI partner logos (**HDFC Bank, ICICI Bank, SBI, Bajaj Finserv, TVS Credit**)
- **Why Choose Us** yellow-and-black feature showcase covering pricing, festive offers, official warranty, easy EMI, after-sales service, and store pickup
- **Special Offers** highlighting the live **New Year Offer** and past festive offers (Diwali, Pongal, Independence Day)
- Sample customer reviews, 4-column contact pre-footer, slim footer, and floating **WhatsApp & Instagram** buttons

### E-Commerce Shop (`shop.html`)
- Icon-only sticky navbar (`Search`, `Notifications` bell with unread dot, `Home`)
- **Happy New Year 2027** offer banner with live countdown (`Days : Hrs : Min : Sec`)
- Wide, tall auto-rotating featured carousel (7 slides, hover pause, touch swipe, animated progress-fill indicator pills)
- Category filter chips: **All**, **Phones**, **Earbuds**, **Neckbands**, **Wired Earphones**
- Responsive product grid (**3 columns on PC / 2 columns on mobile**) with real product images and offline SVG fallbacks
- Favourites toggle and sticky **Compare** bar (up to 3 items side by side)

### Search & Results (`search.html`, `results.html`)
- Dedicated white search page with previous searches (`localStorage`), brand shortcut chips, and live bold-highlighted suggestions
- Smart `X` button (clears text first; closes back to shop when empty)
- Filterable results by **Brand**, **Price range**, **RAM/Storage**, and **In stock only**
- **Notify me when available** button on out-of-stock / coming-soon items (triggers a simulated back-in-stock notification after ~10 seconds)

### Product Detail Page (`product.html`)
- Centred Amazon-style gallery with focused zoom-view thumbnails and colour swatches
- Dynamic variant selector (updates pricing automatically)
- Soft-gated actions requiring sign-in: **WhatsApp enquiry** (pre-filled message), **EMI calculator** (down payment slider + 3/6/9/12 months), **Favourite**, and **Notify me**
- Info cards for EMI, Offers, Warranty & Service, Pick Up in Store, Specifications, About This Item, Reviews, and Similar Products
- Mobile sticky bottom action bar (`WhatsApp`, `Call`, `EMI`)

### Demo Wrapper (`demo.html`)
- Toggle smoothly between **PC View** and **Mobile (390px)** frame preview for client presentations.

## Catalog Included
- **12 Smartphones:** Samsung, Redmi, Vivo, Oppo, Realme, OnePlus, Apple, Poco, Motorola, iQOO, Infinix, Tecno
- **6 Audio Accessories:** OnePlus Nord Buds 3, Realme Buds Air 6, OnePlus Bullets Wireless Z2, boAt Rockerz 255 Pro+, Apple EarPods (USB-C), JBL C100SI Wired Earphones

## Quick Start

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser (or open `demo.html` to preview PC and Mobile views).
3. No `npm install` or build step required.

## Demo Credentials & Shortcuts

- **Pre-made demo account** (`auth.html`):
  - **Mobile:** `9999999999`
  - **Password:** `demo123`
  - Sessions are stored in `localStorage` for 30 days.
- **Offer-end shortcut:** On `shop.html` or `product.html`, press **`D` three times** (or add `?demo=end` to the URL) to jump the countdown to 10 seconds left and watch the banner hide and prices revert live without reloading.

## Project Structure

```text
sk-mobiles-demo/
├── index.html        # Landing page
├── shop.html         # E-commerce home
├── search.html       # White search page
├── results.html      # Filtered search results
├── product.html      # Product detail page
├── auth.html         # Sign in / Sign up
├── demo.html         # PC / Mobile preview wrapper
├── css/
│   ├── base.css      # Design tokens, brand title, navbar, buttons, modals
│   ├── landing.css   # Landing page layout and sections
│   ├── shop.css      # Banner, auto-slider, product grid, search & results
│   └── product.css   # Detail page, EMI calculator, info cards
└── js/
    ├── data.js       # Shop config, offer config, products, banks, reviews
    ├── store.js      # localStorage/sessionStorage auth, favourites, compare, notifications
    ├── offers.js     # Pricing logic, countdown timer, demo shortcut
    ├── ui.js         # Shared UI components, soft-gate helper, cards, compare modal
    ├── landing.js    # Landing page hydration
    ├── shop.js       # Offer banner, slider, category filter & grid
    ├── search.js     # Search history & live suggestions
    ├── results.js    # Results filtering & Notify me
    ├── product.js    # Gallery, variants, EMI calculator, WhatsApp enquiry
    └── auth.js       # Sign in / Sign up flow
```

## Customization

Edit `SHOP` and `OFFER` at the top of `js/data.js` to update:
- Store name, address, phone number, email, opening hours, and map link
- WhatsApp number and Instagram link
- Live offer title, tagline, start/end dates, and discount percentages
- Brand colours in `:root` inside `css/base.css` (`--sk-yellow`, `--sk-black`)

## Note
This is a **frontend-only demo**. Product data, prices, ratings, reviews, authentication, and notifications are simulated in the browser using `localStorage` and `sessionStorage`. No real backend, payment gateway, or admin panel is connected.
