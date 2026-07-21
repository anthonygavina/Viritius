# Viriatus Consulting — Website

Professional single-page website for **Viriatus Consulting** (Anthony Gavina).

**Business Transformation & IT Projects**

---

## Quick Start (View Locally)

Just open `index.html` in any modern browser, or run a local server:

```bash
# Python
python3 -m http.server 8000

# Then visit http://localhost:8000
```

---

## What’s Included

```
viriatus-website/
├── index.html          # Main page (all content)
├── css/styles.css      # Custom styles + Tailwind overrides
├── js/main.js          # Navbar, mobile menu, form, animations
├── images/
│   ├── logo_header.png       # Primary logo (gold wheel + wordmark)
│   ├── logo5_clean.png       # Alternative monogram logo
│   ├── v_icon.png            # Icon-only version
│   ├── favicon.png / -32 / -64
│   └── apple-touch-icon.png
└── README.md
```

---

## Design System

| Token       | Value                          |
|-------------|--------------------------------|
| Primary     | Navy `#102a43` / `#0a1929`     |
| Accent      | Gold `#c5a572` / `#b8944f`     |
| Fonts       | Inter (UI) + Playfair Display  |
| Style       | Clean, corporate, premium      |

---

## Hosting (Recommended — Free)

### Option 1: Cloudflare Pages (Best free choice 2026)
1. Create free account at [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect a GitHub repo (push this folder)
3. Build settings: **Framework preset = None**, Output directory = `/` (or leave blank)
4. Deploy → free custom domain + unlimited bandwidth + SSL

### Option 2: Netlify
1. Drag & drop the `viriatus-website` folder at [app.netlify.com/drop](https://app.netlify.com/drop)
2. Or connect GitHub
3. Free SSL + custom domain

### Option 3: GitHub Pages
1. Push to a repo
2. Settings → Pages → Deploy from branch (`main` / root)
3. Site lives at `username.github.io/repo`

### Option 4: Vercel
Excellent if you later add a Next.js/React version.

---

## Custom Domain

1. Buy a domain (Porkbun / Cloudflare / Namecheap ≈ £10–15/year)
   - Suggested: `viriatusconsulting.com` or `viriatus.co.uk`
2. In your host (Cloudflare Pages / Netlify) → Custom Domains → Add
3. Point DNS (usually just add the CNAME or A records they give you)
4. SSL is automatic and free

---

## Contact Form

The form currently falls back to `mailto:` (opens the visitor’s email client).

For a real backend form (recommended):

1. Go to [formspree.io](https://formspree.io) → create free form
2. Copy your form endpoint (e.g. `https://formspree.io/f/xyzabc`)
3. In `index.html` replace:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
   with your real endpoint.
4. Redeploy. Done.

Alternatives: Getform, Basin, Netlify Forms (if on Netlify).

---

## Content Notes

All copy is derived directly from Anthony Gavina’s CV and positioned for a senior independent consulting practice:

- Hero + proof points (20+ years, £10M+, 100+ sites)
- Services mapped to real delivery experience
- Track record: Merlin Entertainments, BBC Worldwide, Microsoft
- Clear CTA and contact details

---

## Next Possible Enhancements

- Add a simple blog / insights section (Astro or plain Markdown)
- Case study detail pages
- PDF CV download button
- Google Analytics / Plausible
- Dark mode toggle
- Multi-language (if targeting EU markets)

---

## Licence

All rights reserved — Viriatus Consulting / Anthony Gavina.
Created 2026.
