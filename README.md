# removebg - Free AI Background Remover & Editor

> Main Web Application URL: [https://removebg2.web.app/](https://removebg2.web.app/)  
> Powered & Maintained by **HyperLogics InfoTech** ([https://hyperlogics.web.app/](https://hyperlogics.web.app/))  
> GitHub Repository: [https://github.com/tiwarivk1511/removebg.git](https://github.com/tiwarivk1511/removebg.git)

![removebg Banner](https://github.com/tiwarivk1511/removebg/blob/main/public/removebg_logo.png?raw=true)

## Overview

**removebg** is an ultra-modern, high-performance web application designed for instant AI image background removal and customization. Built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4, removebg enables creators, e-commerce stores, graphic designers, and photographers to extract sub-pixel transparent PNG cutouts for free without registration or watermarks.

---

## Key Features & Capabilities

### ⚡ 1. Deep Learning AI Segmentation Engine
- **Local Neural Network Inference:** Utilizes `@imgly/background-removal` WASM/ONNX neural AI models directly inside the browser.
- **Sub-Pixel Contour Precision:** Accurately segments fine hair, fur, complex clothing textures, and transparent objects.
- **Zero Server Storage Privacy:** Photos are processed in real-time during the active browser session and are immediately erased when the tab is closed or refreshed.

### 🌐 2. Versatile Image Import
- **Drag & Drop / Local File Upload:** Drag and drop files or browse local device storage.
- **1-Click Sample Images:** Instant 1-click test photos for portrait, sneaker, and pet subjects.
- **Web Image URL Import:** Paste any public image web URL (`https://...`) to import and remove backgrounds directly.

### 📦 3. Bulk Batch Processing (Up to 500 Images)
- **500 Image Batch Capacity:** Upload and process up to 500 product photos or portraits simultaneously.
- **Multi-Threaded Parallel Execution:** Concurrently processes batch queues for ultra-fast performance.
- **8K Ultra HD ZIP Download:** Packages all processed transparent PNG cutouts into a single `.zip` file (`JSZip`).

### 🎨 4. Background Replacer Studio
- **Solid Colors:** Studio White, Obsidian Black, Deep Navy, Neon Cyan, Royal Blue, Sunset Purple, Rose Pink, and Emerald Green.
- **Custom Color Picker:** Native color wheel selector for any custom hex background color.
- **Studio Gradients:** Preset linear gradients (Cyber Cyan, Sunset Flame, Midnight Neon, Emerald Aura, Cosmic Pink, Nordic Frost).
- **Custom Dual Gradient Generator:** Interactive dual-color picker (`Color 1 → Color 2`) generating custom `linear-gradient` backdrops.
- **Custom Photo Backdrop:** Upload custom background images to instantly swap studio scenes.

### 🖌️ 5. Touch-Up Studio & 3D Shadow
- **Magic Eraser & Restore Subject Brushes:** Manually erase or restore specific pixels with adjustable brush sizes.
- **Linear Undo / Redo History:** Unlimited state history for precise editing control.
- **3D Drop Shadow Controls:** Add customizable 3D realistic drop shadows with adjustable blur and opacity.

### 📦 6. Bulk Batch Processing (Up to 500 Images)
- **500 Image Batch Capacity:** Upload and process up to 500 product photos or portraits simultaneously.
- **Multi-Threaded Parallel Execution:** Concurrently processes batch queues for ultra-fast performance.
- **8K Ultra HD ZIP Download:** Packages all processed transparent PNG cutouts into a single `.zip` file (`JSZip`).


### 🚀 7. Unrestricted SEO, GEO & AEO Dominance
- **100% Unrestricted Search Crawling:** `robots.txt` allows all search engine indexers (`Googlebot`, `Bingbot`, `Slurp`, `Baidu`, `Yandex`) and AI crawlers (`GPTBot`, `PerplexityBot`, `ClaudeBot`).
- **Rich Snippets & Review Stars Schema:** Embedded `Product` (4.95 Rating), `SoftwareApplication`, `HowTo`, `Organization`, and `FAQPage` JSON-LD schemas.
- **Generative Engine Optimization (GEO):** `llms.txt` and `llms-full.txt` machine-readable context documents for AI search engines.
- **Google Search Console & Naver Verification:** Verified via site verification meta tags, `ads.txt`, and HTML verification files.

### 📊 8. Analytics & Tag Management
- **Firebase Analytics:** Integrated Web SDK (`G-SC92Q40G3H`) tracking sessions and page views via `.env.local`.
- **Google Tag Manager (GTM):** Configured GTM script container (`GTM-N379L42K`) with `<noscript>` fallback.

---

## Tech Stack

| Component | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) with Static Output Export |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 & Glassmorphic Light Theme |
| **Animations** | `motion/react` (Framer Motion) |
| **AI Neural Engine** | `@imgly/background-removal` (WASM / ONNX) |
| **ZIP Packaging** | `jszip` |
| **Icons** | Lucide React |
| **Analytics & Tags** | Firebase Analytics & Google Tag Manager (GTM) |
| **Hosting** | Firebase Hosting (`removebg2.web.app`) |

---

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/tiwarivk1511/removebg.git
   cd removebg
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env.local`:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyAZiRDQu0dBXI_vrFwu2Wrjnd8n4GZ7lnI"
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="removebg-281c8"
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="G-SC92Q40G3H"
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION="Y211WQLWdfyh7PZgJsrSb0qvSLBZjQh6bD8w00yDTM0"
   NEXT_PUBLIC_ADSENSE_CLIENT_ID="ca-pub-8719202935652940"
   NEXT_PUBLIC_GTM_ID="GTM-N379L42K"
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Deployment

### Production Build
To create a static production build (`out/` directory):
```bash
npm run build
```

### Firebase Hosting Deployment
Deploy the static export directly to Firebase Hosting:
```bash
npx firebase-tools deploy --only hosting
```

---

## Corporate Operating Identity

**removebg** is engineered and maintained by **HyperLogics InfoTech**.

- **Main Tool Web App:** [https://removebg2.web.app/](https://removebg2.web.app/)
- **Corporate Company Site:** [https://hyperlogics.web.app/](https://hyperlogics.web.app/)
- **GitHub Repository:** [https://github.com/tiwarivk1511/removebg.git](https://github.com/tiwarivk1511/removebg.git)
- **Copyright:** © HyperLogics InfoTech. All rights reserved.
