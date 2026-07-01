# Rudra Goyal — Personal Portfolio

Welcome to the source code for my personal portfolio! This is a modern, highly interactive, and cinematic website built to showcase my projects, skills, and background as a Software Developer & Machine Learning Enthusiast at IIT Roorkee.

 ---

## 🎨 Design & Aesthetic
The portfolio is designed with a premium, "dark mode by default" aesthetic aimed at highlighting technical proficiency. 

---

**Key Visual Features:**
* **Interactive Canvas Background:** A dual-layered background featuring an interactive Neural Network (nodes that react and connect to your mouse) alongside floating, cinematic Ember particles.
* **Blueprint Grid:** A subtle, edge-to-edge electric blue grid pattern underlays the entire site, giving a structured, engineering feel.
* **Custom Cursor:** A highly responsive custom cursor with a magnetic aura effect that interacts with buttons and links.
* **Glassmorphism:** Premium frosted-glass overlays and modal popups.

---

## 🛠️ Technology Stack
This project is deliberately built without heavy frameworks to ensure maximum performance and granular control over the DOM.

* **HTML5:** Semantic, accessible structure.
* **Vanilla CSS (CSS Variables):** Fully custom design system using CSS variables (`variables.css`), CSS Grid, and Flexbox. No Tailwind or Bootstrap.
* **Vanilla JavaScript (ES6+):** Component-based architecture separating logic (nav, cursor, particles) from content rendering.
* **GSAP & ScrollTrigger:** Used for advanced, high-performance scroll animations, revealing elements as they enter the viewport.
* **Lenis:** Implemented for buttery-smooth scrolling physics.

---

## 📁 Project Structure

```text
├── index.html           # Main entry point
├── data/
│   └── projects.json    # Dynamic database for portfolio projects
├── css/
│   ├── variables.css    # Global design tokens (colors, fonts, spacing)
│   ├── main.css         # Global layout and utilities
│   └── [section].css    # Component-specific styles (hero, about, etc.)
├── js/
│   ├── main.js          # Main initialization script
│   ├── components/      # UI logic (particles, cursor, nav)
│   ├── sections/        # Section-specific logic
│   └── utils/           # Helper functions (animations)
└── images/              # Static assets and thumbnails
```
---

## 📝 Managing Content
The **Projects** section is dynamically rendered. To add or modify projects, simply edit the `data/projects.json` file. 
When a user clicks a project card, a cinematic modal opens to display the detailed `timeline`, `features`, and `challenges` defined in the JSON file.

---

## ⚡ Performance & Accessibility
* **Reduced Motion:** The canvas background and GSAP animations respect the `prefers-reduced-motion` media query.
* **Semantic HTML:** ARIA labels and roles are utilized throughout to ensure screen reader compatibility.
* **Asset Optimization:** Minimal blocking scripts; GSAP and Lenis are loaded via CDN with `defer`.

---
*Designed and built by Rudra Goyal.*
