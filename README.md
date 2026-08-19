# 👟 NIKE AIR MAX 1 — SEE THE AIR

> **A Cinematic, Scroll-Driven Conceptual Product Experience**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://nikeshoeswebpage.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/Neha501/nikeshoeswebpage)

---

## 🌟 Overview

**Nike Air Max 1 — See the Air** is a premium, interactive web experience celebrating Tinker Hatfield’s legendary 1987 silhouette. Built around a **300-frame cinematic image sequence**, the web app allows users to seamlessly explore the shoe from every angle through smooth, responsive scroll interaction.

---

## ✨ Key Features

- 🎥 **Cinematic 360° Scroll Animation**: Canvas-rendered frame sequence synced to scroll depth.
- ⚡ **Optimized Concurrent Frame Loader**: Preloads 300 high-resolution frames concurrently with real-time percentage progress bar.
- 🎨 **High-Fashion Editorial Typography**: Pairing classical **Bodoni Moda** serif with technical **IBM Plex Mono** & **IBM Plex Sans**.
- 📍 **Interactive Chapter Navigation**:
  - `01 / ICON` — The revolutionary silhouette
  - `02 / AIR` — Seeing the visible Air window
  - `03 / LAYERS` — Exploded construction breakdown
  - `04 / ICON` — Performance legacy
- 🔴 **Dynamic Active Scroll Highlighting**: Active navbar chapter links automatically highlight in **Nike Red (`#d71920`)** as you scroll.
- 📐 **Device Pixel Ratio Aware Canvas**: High-DPI screen scaling for sharp 60fps rendering on retina and mobile displays.
- 📱 **Fully Responsive Layout**: Adaptive layout across mobile, tablet, and widescreen desktop screens.

---

## 🛠️ Technology Stack

- **Structure**: HTML5 (Semantic Markup)
- **Styling**: Vanilla CSS3 (Custom Design System, Fluid Typography `clamp()`, Glassmorphism, CSS Variables)
- **Animation & Logic**: Vanilla JavaScript ES6+ (HTML5 Canvas 2D API, RequestAnimationFrame, Intersection Observer)
- **Fonts**: Google Fonts (`Bodoni Moda`, `IBM Plex Mono`, `IBM Plex Sans`)
- **Deployment**: Vercel

---

## 📁 Directory Structure

```text
nikeshoeswebpage/
├── index.html            # Main HTML document
├── styles.css            # Custom CSS design system & responsive layout
├── script.js             # Canvas sequence loader & scroll sync logic
├── design_guidlines.json # Project design tokens & configuration
├── frames/               # 300 image frame sequence (ezgif-frame-001.jpg to ezgif-frame-300.jpg)
└── README.md             # Project documentation
```

---

## 🚀 Getting Started

### Local Development

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Neha501/nikeshoeswebpage.git
   cd nikeshoeswebpage
   ```

2. **Run a Local Server**:
   You can serve the static directory using Python, Node `http-server`, or VS Code Live Server:

   - **Using Python**:
     ```bash
     python -m http.server 8080
     ```
   - **Using Node `http-server`**:
     ```bash
     npx http-server -p 8080
     ```

3. **Preview in Browser**:
   Open `http://localhost:8080` in your web browser.

---

## 🌐 Deployment

The repository is configured for automatic deployment via **Vercel**:
- Production Branch: `main`
- Live App URL: [https://nikeshoeswebpage.vercel.app](https://nikeshoeswebpage.vercel.app)

---

## 📄 License & Disclaimer

*This project is a conceptual design study created for educational and portfolio demonstration purposes. Not affiliated with or endorsed by Nike, Inc.*
