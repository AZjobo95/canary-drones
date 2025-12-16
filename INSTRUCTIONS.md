# Instructions to Build "Canary Drones" SEO Website

This guide outlines the steps to build a high-performance, SEO-optimized website for **Canary Drones**, modeled after [Phoenix Drone Pros](https://www.phoenixdronepros.com/).

**Goal:** Create a visually appealing, fast-loading website that achieves 100% Google Lighthouse scores.

## 1. Technology Stack Selection

To ensure 100% Lighthouse scores (Performance, Accessibility, Best Practices, SEO), we will use a modern static site generation (SSG) approach.

*   **Framework:** [Next.js](https://nextjs.org/) (React framework) - Excellent for SEO and performance via Static Site Generation (SSG).
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS for rapid, lightweight styling.
*   **Icons:** [Lucide React](https://lucide.dev/) or [Heroicons](https://heroicons.com/).
*   **Deployment:** [Cloudflare Pages](https://pages.cloudflare.com/) - Fast, secure, and globally distributed hosting.

## 2. Project Setup

1.  **Initialize the project:**
    ```bash
    npx create-next-app@latest canary-drones --typescript --tailwind --eslint
    cd canary-drones
    ```
    *   Select `Yes` for all default options (App Router, src directory, etc.).

2.  **Install dependencies:**
    ```bash
    npm install lucide-react framer-motion
    ```
    *   `framer-motion`: For smooth, lightweight animations (optional but adds polish).

## 3. Site Structure & Content

Based on the reference site, structure your application as follows:

### Pages (`src/app/`)
*   `page.tsx`: The main landing page (Single Page Application feel or multi-page).
*   `services/page.tsx`: Detailed services list.
*   `contact/page.tsx`: Contact form and info.
*   `about/page.tsx`: Company background.

### Components (`src/components/`)
Create these reusable components to match the reference site's sections:

1.  **Navbar:** Sticky header with logo and navigation links.
2.  **Hero:** Full-screen background image/video, headline ("Drone Photography & Video Production"), sub-headline ("Canary Drones"), and primary CTA ("Schedule Now").
3.  **IntroSection:** "Welcome to Canary Drones" text.
4.  **WhyChooseUs:** Grid of benefits (High Quality, Fast Turnaround, Licensed Pilots).
5.  **ServicesGrid:** Cards for:
    *   Residential Real Estate
    *   Commercial Real Estate
    *   Construction Sites
    *   Events & Weddings
    *   Search & Rescue
    *   Thermal Inspections
6.  **VideoShowcase:** Section for "Video Offering Memorandum" or demo reel.
7.  **Testimonials:** Carousel or grid of client reviews.
8.  **ClientLogos:** Bar of client logos (Real Estate firms, Construction companies).
9.  **Footer:** Links, Contact Info, Social Media icons.

## 4. Implementation Details for 100% Lighthouse Scores

### A. Performance (Lazy Loading & Images)
*   **Next.js Image Component:** ALWAYS use `next/image`. It handles lazy loading and prevents layout shifts (CLS).
    *   *Note:* Since we are deploying to Cloudflare Pages (Static), use `unoptimized: true` in config or a 3rd party loader (Cloudinary/Imgix) for automatic resizing.
    ```tsx
    import Image from 'next/image';

    <Image
      src="/hero-drone.jpg"
      alt="Aerial view of Canary Wharf"
      width={1200}
      height={800}
      priority={true} // Only for the Hero image (Above the Fold)
      placeholder="blur" // Optional: blur-up effect
    />
    ```
*   **Font Optimization:** Use `next/font` to load Google Fonts (e.g., Inter or Roboto) without layout shift.

### B. Accessibility (A11y)
*   **Alt Text:** Ensure every `<Image />` has a descriptive `alt` prop.
*   **Contrast:** Use Tailwind colors that pass contrast ratios (e.g., `text-gray-900` on white).
*   **Semantic HTML:** Use `<header>`, `<main>`, `<section>`, `<footer>`, `<h1>` through `<h6>` correctly.
*   **Buttons:** Ensure buttons have accessible names or `aria-label`.

### C. SEO (Search Engine Optimization)
*   **Metadata:** Configure `src/app/layout.tsx` and individual pages.
    ```tsx
    export const metadata = {
      title: 'Canary Drones | Professional Aerial Photography & Video',
      description: 'Premier drone services for real estate, construction, and events. FAA licensed pilots serving [Your Location].',
      openGraph: {
        title: 'Canary Drones',
        description: 'Professional Drone Services',
        images: ['/og-image.jpg'],
      },
    }
    ```
*   **Sitemap:** Add a `sitemap.ts` file in `src/app/` to generate a sitemap automatically.

### D. Best Practices
*   **HTTPS:** Cloudflare handles this automatically.
*   **No Console Errors:** Ensure clean code.

## 5. Step-by-Step Coding Guide

### Step 1: Layout & Navbar
*   Update `src/app/layout.tsx` to include the `Navbar` and `Footer`.
*   Use a semantic `<nav>` tag.

### Step 2: The Hero Section
*   Use a high-quality background image.
*   Overlay text with a dark semi-transparent background (`bg-black/50`) to ensure text readability.
*   Add a "Call to Action" (CTA) button linking to the Contact section.

### Step 3: Services Section
*   Create a data array for services:
    ```typescript
    const services = [
      { title: "Residential Real Estate", desc: "Sell homes faster...", icon: HomeIcon },
      // ... others
    ];
    ```
*   Map through this array to render cards.

### Step 4: Contact Form
*   Use a simple form or integrate with a service like **Formspree** or **EmailJS** so you don't need a backend.

## 6. Final Polish & Audit

1.  **Run Build:** `npm run build` to check for errors.
2.  **Run Lighthouse:**
    *   Open Chrome DevTools -> Lighthouse tab.
    *   Select "Navigation" (Default).
    *   Click "Analyze page load".
3.  **Fix Issues:** Address any red or orange warnings immediately.

## 7. Content Adaptation (Phoenix -> Canary)

*   **"Phoenix Drone Pros"** -> **"Canary Drones"**
*   **Location:** Change "Phoenix, Arizona" to your target location.
*   **Phone/Email:** Update contact details.
*   **Images:** Replace stock images with your own drone shots or high-quality royalty-free stock (Unsplash/Pexels) relevant to drones.

## 8. Deployment to Cloudflare Pages

1.  **Configure `next.config.mjs`:**
    Enable static export for deployment to Cloudflare Pages.
    ```javascript
    /** @type {import('next').NextConfig} */
    const nextConfig = {
      output: 'export',
      images: {
        unoptimized: true, // Required for static export unless using a loader
      },
    };
    export default nextConfig;
    ```

2.  **Deploy:**
    *   Push your code to a GitHub repository.
    *   Go to Cloudflare Dashboard > Pages > Connect to Git.
    *   Select your repository.
    *   **Build Settings:**
        *   **Framework Preset:** Next.js (Static HTML Export)
        *   **Build Command:** `npm run build`
        *   **Output Directory:** `out`

## 9. Analytics & Tracking Integration (Cloudflare Zaraz)

To achieve 100% Lighthouse scores, we will use **Cloudflare Zaraz**. Zaraz offloads third-party tools (like Google Analytics, Facebook Pixel) to the cloud, preventing them from slowing down the browser.

1.  **No Code Changes Required:**
    *   Do **not** add Google Analytics or other tracking scripts directly to `src/app/layout.tsx`.
    *   Zaraz will automatically inject the necessary script when the site is proxied through Cloudflare.

2.  **Configuration in Cloudflare Dashboard:**
    *   Go to your Cloudflare Dashboard > **Zaraz**.
    *   **Add Tool:** Select "Google Analytics 4" (or any other tool).
    *   **Configure:** Enter your Measurement ID (`G-XXXXXXXXXX`).
    *   **Triggers:** Default is "Pageview", which works automatically with Next.js route changes if configured correctly (Zaraz supports SPA mode).

3.  **Verify:**
    *   Once deployed, check the Network tab in DevTools. You should see requests to `zaraz` instead of `google-analytics.com`.

---

**Ready to start?** Run the setup commands in Section 2 and begin building the components!
