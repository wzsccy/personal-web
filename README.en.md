# Personal Portfolio Website

[简体中文](README.md) | English

A zero-build, pure static personal portfolio and engineering showcase built with vanilla HTML5, CSS3, and JavaScript. Designed with a clean data-driven architecture for direct hosting on GitHub Pages.

- **Live Preview**: https://wzsccy.github.io/personal-web/

---

## Key Features

### Visual & Theme System
- **Dark / Light Dual Theme**: Defaults to a crisp high-contrast dark engineering aesthetic with one-click light mode switching persisted via `localStorage`. Colors, interactive canvas graphics, and embedded SVG workflow diagrams stay synchronized with the active theme.
- **Bilingual Switch (ZH / EN)**: Instant toggle between Simplified Chinese and English from the top bar, covering navigation, section headings, project summaries, engineering decisions, and modal dialogs.
- **Responsive & Accessible**: Built on a 4px spacing grid and neutral gray design tokens for desktop, tablet, and mobile viewports, with clear keyboard focus rings, semantic ARIA attributes, and `prefers-reduced-motion` support.

### Interactive Modules
- **Interactive Hero Canvas & Profile Card**: Lightweight Canvas topology mesh that responds subtly to pointer proximity, paired with a compact avatar card and animated key metrics.
- **Focus & Role Readiness Pillars**: Three-column scannable capability cards mapping core engineering tracks and delivered project evidence with direct anchor navigation.
- **Multimodal Project Showcase**:
  - **Desktop GUI Showcase**: Minimal desktop window chrome with runtime status labels, lightbox zoom, and multi-state screenshot switching.
  - **Interactive Workflow Diagrams**: Dual-theme SVG previews paired with an in-page embedded interactive diagram modal for pan/zoom inspection without leaving the site.
  - **Code Peek**: Toggle directly between visual previews and representative source code/configuration snippets inside each project card.
  - **Engineering Decisions**: Collapsible accordions highlighting architectural trade-offs and technical rationale on demand.
- **Bidirectional Skill Cross-Filter**: Skills in the bottom matrix map 1-to-1 with project card stack tags and display live project counts; clicking any linked skill filters and highlights matching projects.
- **Certificates Gallery**: Responsive 4-column gallery with full-resolution lightbox preview and keyboard (`Escape`) dismissal.
- **Command Palette (`Ctrl + K` / `⌘ + K`)**: Fuzzy-search modal for jumping to projects, toggling theme/language, opening document previews, or showing the mobile QR code.
- **In-Page PDF Preview & Social Sharing**: Embedded PDF preview modal (with direct download and new-tab actions), scannable mobile QR modal, custom SVG Favicon, and `1200×630` Open Graph preview card.

---

## Directory Structure

```text
.
├── index.html               # Semantic page entry, modal containers, and Open Graph metadata
├── styles.css               # Design tokens, dark/light themes, responsive grid, and components
├── app.js                   # Client-side interactivity (canvas, filters, i18n, theme, palette, modals)
├── data/
│   └── portfolio.js         # Centralized bilingual configuration and content data
├── assets/
│   ├── avatar.jpg           # Display avatar
│   ├── favicon.svg          # Vector browser favicon
│   ├── og-card.png          # 1200×630 Open Graph preview image
│   ├── qr-site.svg          # Vector QR code for mobile access
│   ├── projects/            # Application GUI screenshots
│   ├── diagrams/            # Dual-theme SVG diagrams and interactive HTML viewers
│   ├── awards/              # Competition & award certificate images
│   └── resume/              # Bilingual PDF document assets
├── LICENSE                  # MIT License
└── .nojekyll                # Disables Jekyll processing on GitHub Pages
```

---

## Local Preview

No dependencies or build steps are required. Serve the repository root with any static HTTP server:

```bash
# Option 1: Python built-in HTTP server
python -m http.server 8000

# Option 2: Node.js serve
npx serve .
```

Then open `http://127.0.0.1:8000/` in your browser.

---

## Customization

- **Content & Configuration**: Edit `data/portfolio.js` to update bilingual copy, projects, skills, and awards. Keep project stack tag names aligned with `skillGroups` to preserve automatic cross-filtering.
- **Visual Assets**: Replace images, SVGs, or PDFs under `assets/`. Increment the query string version (e.g., `?v=...`) in `index.html` after updating static files to bust browser caches.

---

## Deploying to GitHub Pages

1. Push the repository to the `main` branch on GitHub.
2. Navigate to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.

---

## License

This project is open-sourced under the [MIT License](LICENSE).
