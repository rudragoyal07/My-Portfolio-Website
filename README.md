# Rudra Goyal — Personal Portfolio

Welcome to the source code for my personal portfolio! This is a modern, highly interactive, and cinematic website built to showcase my projects, skills, and background as a Software Developer, ML and Entrepreneurship Enthusiast at IIT Roorkee.

 ---

 ## 🌐 Live Demo

Experience the portfolio live:

**🔗 Website:** https://rudragoyal.netlify.app/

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
Open `/admin/` on the portfolio to add, edit, feature or remove projects. Sign in with a fine-grained GitHub personal access token owned by **rudragoyal07**, scoped to **My-Portfolio-Website** with **Contents → Read and write**. The editor sends the token directly to GitHub and holds it in memory for the current tab. Refreshing or signing out clears it.

Select a project or choose **Add project**. Each entry has a title, summary, cover image and image description. Optional fields include status, category, timeline, technologies, links and case-study notes. Choose a JPG, PNG or WebP directly from your device and check the preview. You can also enter an existing image URL or portfolio path. To remove an entry, select **Delete project** and confirm.

**Save project** adds the cover under `images/projects/uploads/` and updates `data/projects.json` in one commit to `main`. Uploaded images are resized to a maximum of 1800 pixels on the longest side and stored by content hash. Text-only changes reuse the existing image. Choose **View commit** in the confirmation to inspect the exact files on GitHub. With Netlify connected to that production branch, the public cards and detail views update after the deploy succeeds. GitHub rejects a save when another editor has already advanced the branch. Copy the draft and reload the dashboard to reconcile it. The same dashboard targets GitHub when opened on localhost.

The initial covers include screenshots of ResourceX AI, MIESS and Paint Tool, a crop of the Liquid-Red mesh from Rudra’s public profile artwork, and an illustration using NASA’s Eileen Collins portrait from scikit-image. HOMA uses an illustrative interior photograph from [Unsplash](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0).

---

## ⚡ Performance & Accessibility
* **Reduced Motion:** The canvas background and GSAP animations respect the `prefers-reduced-motion` media query.
* **Semantic HTML:** ARIA labels and roles are utilized throughout to ensure screen reader compatibility.
* **Asset Optimization:** Minimal blocking scripts; GSAP and Lenis are loaded via CDN with `defer`.

---

## 🚀 Future Improvements

This portfolio is designed with scalability in mind. Planned enhancements include:

* ☁️ Migration from local `projects.json` to Supabase
* 📝 Integrated blog section for technical articles and project write-ups
* 📊 Visitor analytics dashboard
* 📈 Project view and interaction tracking
* 🌗 Light/Dark theme switcher
* 📬 Backend-powered contact form with email notifications
* 🏆 Dynamic achievements and certifications management
* 🎥 Support for project videos and image galleries
* 🔍 Advanced project filtering and search
* 🏷️ Category and technology-based project organization
* 📱 Progressive Web App (PWA) support
* ⚡ Additional performance optimizations and accessibility improvements

---

## 🤝 Contributions

This is a personal portfolio project. Suggestions, feedback, and ideas are always welcome. Feel free to open an Issue or submit a Pull Request if you have recommendations for improvements.

---

## ⭐ Support

If you found this project helpful or inspiring, consider giving it a **⭐ Star** on GitHub. It helps support the project and encourages future development.

---
*Designed and built by Rudra Goyal.*
