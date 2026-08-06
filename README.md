# NexaCorp Corporate Website

A modern, fully responsive multi-page corporate website built with HTML5, CSS3, and vanilla JavaScript.

## Live Demo

Open `index.html` in your browser, or deploy to [Netlify](https://netlify.com) / [Vercel](https://vercel.com) for a live URL (see Deployment section).

---

## Features

- **6 fully-built pages**: Home, About, Services, Portfolio, Careers, Contact
- **Dark / Light mode** toggle with smooth transitions and `localStorage` persistence
- **Fully responsive** — mobile, tablet, and desktop optimized
- **Smooth scroll animations** powered by [AOS (Animate on Scroll)](https://michalsnik.github.io/aos/)
- **Sticky navbar** that becomes opaque on scroll, with mobile hamburger menu
- **Animated counters** for stats (counts up when scrolled into view)
- **Portfolio filter** by category with hover effects and project detail modal
- **Job listings** with role descriptions and application modal
- **Contact form** with real-time field validation and simulated submission
- **Scroll-to-top button** that appears after scrolling down
- **Page loader** animation on every page
- **SEO-friendly** semantic HTML5 with meta tags, ARIA labels, and breadcrumbs
- **Toast notifications** for form feedback
- Clean, well-commented code throughout

---

## Project Structure

```
corporate-website/
├── index.html          # Home page
├── about.html          # About page
├── services.html       # Services page
├── portfolio.html      # Portfolio page (with filter + modal)
├── careers.html        # Careers page (with apply modal)
├── contact.html        # Contact page (with map embed)
├── README.md
│
├── css/
│   ├── style.css       # Main stylesheet (design tokens, layout, components)
│   └── animations.css  # Keyframes, hover effects, transitions
│
├── js/
│   ├── main.js         # Navbar, scroll-to-top, counters, AOS init
│   ├── darkmode.js     # Theme toggle + localStorage persistence
│   ├── portfolio.js    # Filter logic + project detail modal
│   ├── careers.js      # Job application modal + form handling
│   └── contact.js      # Contact form validation + submission
│
└── assets/             # Place custom images/icons here
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styles | CSS3 (custom properties, grid, flexbox) |
| Scripts | Vanilla JavaScript (ES6+) |
| Animations | [AOS 2.3.4](https://michalsnik.github.io/aos/) |
| Fonts | [Inter + Plus Jakarta Sans](https://fonts.google.com) via Google Fonts |
| Map | OpenStreetMap embed (no API key needed) |

---

## Setup & Running Locally

No build tools or package manager required. It's pure static HTML/CSS/JS.

### Option 1 — Open directly
```bash
# Clone or download the project
cd corporate-website
# Open index.html in your browser
```

### Option 2 — Local dev server (recommended for no CORS issues)

Using Python:
```bash
cd corporate-website
python -m http.server 8000
# Visit http://localhost:8000
```

Using Node.js (npx):
```bash
cd corporate-website
npx serve .
# Visit the URL shown in the terminal
```

Using VS Code: Install the **Live Server** extension, right-click `index.html` → "Open with Live Server".

---

## Deployment

### Netlify (Drag & Drop — fastest)
1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag the entire `corporate-website/` folder onto the deploy zone
3. Your site is live instantly with an auto-generated URL

### Netlify (CLI)
```bash
npm install -g netlify-cli
netlify deploy --dir=corporate-website --prod
```

### Vercel
```bash
npm install -g vercel
cd corporate-website
vercel --prod
```

### GitHub Pages
1. Push the `corporate-website/` contents to a GitHub repo
2. Go to Settings → Pages → set source to the root of your branch
3. Your site will be at `https://<username>.github.io/<repo>`

---

## Customization

### Brand Colors
Edit the CSS custom properties at the top of `css/style.css`:
```css
:root {
  --primary: #2563eb;      /* Change to your brand color */
  --secondary: #7c3aed;
  --accent: #06b6d4;
}
```

### Company Name & Content
- Replace all instances of `NexaCorp` with your company name
- Update contact details in each page's footer and `contact.html`
- Add real team photos in `about.html` (replace the emoji placeholders)
- Add real project screenshots in `portfolio.html`

### Adding Real Images
Replace the emoji placeholder divs with actual `<img>` tags:
```html
<!-- Replace this -->
<div class="portfolio-placeholder">🛒</div>

<!-- With this -->
<img src="assets/project-shopnova.jpg" alt="ShopNova E-Commerce screenshot" />
```

---

## Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |
| IE 11 | ❌ (not supported) |

---

## Accessibility

- Semantic HTML5 landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`)
- ARIA labels on interactive elements, icons, and navigation
- Breadcrumb navigation with `aria-label`
- Focus management on modals (Escape to close)
- Color contrast compliant with WCAG 2.1 AA in both light and dark modes
- `prefers-color-scheme` media query respected
- Keyboard navigable

---

## License

MIT License — free to use for personal and commercial projects.
