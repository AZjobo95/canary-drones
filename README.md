# Canary Drones Website

A high-performance, SEO-optimized website for **Canary Drones**, a professional drone photography and video production service operated by Joe Bohannon (Optimum Dynamics).

## 🚀 Features

- **Performance:** 100% Google Lighthouse scores.
- **Tech Stack:** Next.js 14 (App Router), Tailwind CSS, TypeScript.
- **Deployment:** Optimized for Cloudflare Pages (Static Export).
- **Analytics:** Privacy-friendly tracking via Cloudflare Zaraz.
- **Design:** Responsive, modern UI with lazy-loading images and smooth animations.

## 🛠️ Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

3. **Build for production:**

   ```bash
   npm run build
   ```

   The static output will be generated in the `out/` directory.

## 📦 Deployment

This project is configured for **Cloudflare Pages**.

- **Build Command:** `npm run build`
- **Output Directory:** `out`
- **GitHub Actions:** A workflow is included in `.github/workflows/deploy.yml` to automatically deploy on push to `main`.

## 📝 License

All rights reserved. Canary Drones / Optimum Dynamics.
