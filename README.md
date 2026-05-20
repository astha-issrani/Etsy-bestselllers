# Etsy Bestsellers Showcase

A modular React app that fetches and displays the most-favorited (bestselling) products from any public Etsy shop using the **Etsy Open API v3**.

---

## Project Structure

```
src/
├── services/
│   └── etsyApi.js          # All API calls (fetchBestsellingListings, fetchShopInfo)
├── hooks/
│   └── useEtsyListings.js  # Custom hook: loading/error state + orchestrates API calls
├── utils/
│   └── format.js           # Helpers: formatPrice, getListingImage, truncate
├── components/
│   ├── ApiKeyForm.jsx       # Entry screen — API key + shop ID input
│   ├── ApiKeyForm.module.css
│   ├── ShopHeader.jsx       # Shop name, avatar, listing count
│   ├── ShopHeader.module.css
│   ├── ProductCard.jsx      # Single product card with image, price, favorers
│   ├── ProductCard.module.css
│   ├── ProductGrid.jsx      # Responsive grid of ProductCards
│   ├── ProductGrid.module.css
│   ├── LoadingSkeleton.jsx  # Shimmer skeleton shown while loading
│   ├── LoadingSkeleton.module.css
│   ├── ErrorBanner.jsx      # Error display with retry button
│   └── ErrorBanner.module.css
├── App.jsx                  # Root component — view orchestration
├── App.css                  # Design tokens (CSS variables) + global resets
└── index.js                 # React DOM entry point
```

---

## Getting Started

### 1. Get an Etsy API Key

1. Go to [etsy.com/developers/your-apps](https://www.etsy.com/developers/your-apps)
2. Sign in and click **Create a new app**
3. Enable two-factor authentication if prompted
4. Fill in app name/description and submit
5. Wait for approval (24–48 hours)
6. Copy your **API keystring**

### 2. Install & Run

```bash
npm install
npm start
```

### 3. Use the App

- Enter your **API keystring** in the first field
- Enter the **shop ID or shop name** (e.g. `MyEtsyShop`)
- Adjust the product count slider (4–100)
- Click **Fetch Bestsellers**

Products are sorted by `num_favorers` (most-favorited = most loved = bestselling proxy).

---

## Customization

| File | What to change |
|------|----------------|
| `src/App.css` | Colors, fonts (`--accent`, `--bg`, etc.) |
| `src/services/etsyApi.js` | Sort order, includes, pagination |
| `src/components/ProductCard.jsx` | Card layout, what data to show |
| `src/components/ProductGrid.jsx` | Grid columns, spacing |

---

## API Notes

- Rate limit: **1,000 calls/hour** — cache results for production use
- The `sort_on=num_favorers` parameter is the best proxy for "bestselling" available in the public API
- No global Etsy bestseller feed exists — this works per-shop
- Listings sorted by `featured_rank` show what the shop owner has manually featured

---

## Tech Stack

- React 18
- CSS Modules (no CSS-in-JS dependency)
- Etsy Open API v3 (REST + JSON)
- Google Fonts: Playfair Display + DM Sans
