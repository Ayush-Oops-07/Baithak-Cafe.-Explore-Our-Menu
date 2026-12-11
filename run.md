# Running & Managing the Baithak Cafe Website

This guide covers how to run the **Baithak Cafe** website locally, create a production build, preview the built bundle, and update menu items or photos.

---

## Prerequisites

- **Node.js** `v18+` (verified on `v22.19.0`)
- **npm** `v9+` (verified on `v11.17.0`)

---

## 1. Install Dependencies

If you are setting up the project on a new machine or after pulling changes, install the packages first:

```powershell
npm install
```

---

## 2. Start the Development Server

Run Vite's local development server with Hot Module Replacement (HMR):

```powershell
npm run dev
```

Vite will print the local URL in your terminal (typically `http://localhost:5173/`). Open it in your browser to view the site live.

---

## 3. Build for Production

Run TypeScript type-checking and generate the optimized production bundle in `dist/`:

```powershell
npm run build
```

---

## 4. Preview the Production Build Locally

To test the compiled `dist/` bundle locally before deploying:

```powershell
npm run preview
```

By default, Vite preview serves the production build at `http://localhost:4173/`.

---

## Project Structure Overview

- `index.html` — SEO metadata, Open Graph tags, Google Fonts, and LocalBusiness structured data
- `src/data/menu.ts` — All 8 categories and 40 menu items, prices, sizes, add-ons, and food image paths
- `src/data/cafeInfo.ts` — Address, phone, WhatsApp, Instagram, Google Maps, gallery photos, and original menu card paths
- `src/components/Hero3DScene.tsx` & `src/components/SignatureDrinks3D.tsx` — Interactive Three.js / React Three Fiber 3D scenes
- `src/components/DigitalMenuSection.tsx` — Searchable digital menu, category tabs, Pizza size/add-on options, and printed menu card lightbox
- `src/components/CartDrawer.tsx` & `src/utils/whatsapp.ts` — Cart management, free delivery threshold (`₹499`), and formatted WhatsApp order checkout (`+91 95552 10971`)
- `public/assets/cafe/` — Optimized `.webp` cafe interior, hangout, and kitchen photographs
- `public/assets/menu-cards/` — Optimized `.webp` copies of the original printed menu cards
- `public/assets/food/` — 37 optimized `.webp` food photographs (alongside real cafe dish photos in `public/assets/cafe/`)

---

## Deployment Notes

The `dist/` directory created by `npm run build` is a static frontend bundle that can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or any static web host. Ensure the `public/assets/` directory remains intact so all `.webp` images load properly.
