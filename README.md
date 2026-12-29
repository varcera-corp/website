# Varcera - Voice AI for Businesses That Take Calls

The static website for [varcera.in](https://varcera.in/), hosted on GitHub Pages. Varcera's voice AI, Sunayi, is for any business that takes calls (restaurants, clinics, hotels and insurance are examples), with call CRM and management, and POS integration for restaurants.

## Features

- Light-only green and white design
- Responsive layout with a mobile menu
- Scroll animations and hover effects
- Semantic HTML and ARIA labels

## Pages

- `index.html`: hero, solutions, about, contact form
- `sunayi/`: features, dashboard, restaurant example recordings and pricing
- `live/`: embedded live voice demo
- `privacy/`, `terms/`
- `llms.txt`, `sitemap.xml`, `robots.txt`

The demo recordings are expected in `sunayi/audio/` (`sunayi-demo-*.mp3`). Keep that folder when deploying.

Fonts are self-hosted in `fonts/`; pages load `logo-128.webp` and `icon-96.png`.

## Deploying to GitHub Pages

### Option 1: Deploy from main branch

1. Push this code to a GitHub repository
2. Go to **Settings** > **Pages**
3. Under "Source", select **Deploy from a branch**
4. Choose `main` branch and select `/ (root)` folder
5. Click **Save**

Your site will be live at: `https://<username>.github.io/<repository-name>/`

### Option 2: Using as user/organization site

1. Create a repository named `<username>.github.io`
2. Push this code to the repository
3. The site will automatically be live at `https://<username>.github.io`

## Local Development

Simply open `index.html` in a browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve
```

## Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --color-primary: #0F6E4F;
    --color-primary-dark: #0B5A40;
    /* ... */
}
```

### Content
Each page is a plain HTML file. When prices or features change, also update the JSON-LD in `index.html` and `llms.txt`.

### Contact Form
`script.js` sends each message to Formspree (the form's `action` in `index.html`) and to the backend in `LEAD_ENDPOINT`. It counts as sent if either one accepts it.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Varcera. All rights reserved.
