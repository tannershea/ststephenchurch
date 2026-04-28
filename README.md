# St. Stephen Church — Modern Website Redesign

A clean, modern, conversion-focused redesign of the [St. Stephen Church](https://ststephentc.org/) website (6948 Main Street, Trumbull, CT). All content from the original site has been carefully transferred and reorganized into a single, cohesive single-page experience with smart dropdown navigation.

---

## Highlights

- **Single-page layout** with deep-linked anchor sections — fast, friendly, and great for SEO.
- **Drop-down mega-menu** that groups the original 18+ pages into 6 logical categories (About, Worship, Ministries, Faith Formation, Giving, Bulletin).
- **Mobile-first responsive** layout with an off-canvas mobile menu and accordion-style dropdowns.
- **Conversion-focused CTAs** — "View Mass Times", "Join Our Parish", "Give Online", "Register" — placed throughout the page.
- **Animated Bishop's Appeal progress bar** with live stats ($43,299 raised / 64% / 136 donors / $67,900 goal).
- **All original images** integrated in the Outreach section (Ukraine donations, Blessed Sacrament, Off the Streets).
- **Warm Catholic color palette** inspired by stained glass, candlelight, and stone (deep burgundy, warm gold, cream).
- **Cormorant Garamond + Inter** typography pairing for an elegant yet legible feel.
- **Accessible navigation** with keyboard support, ARIA attributes, and visible focus states.
- **Reveal-on-scroll** animations and a sticky navbar for a polished modern feel.

---

## File Structure

```
st-stephen-website/
├── index.html       # Full site markup
├── styles.css       # All visual styles + responsive design
├── script.js        # Dropdowns, mobile menu, progress bar, reveal-on-scroll
├── assets/          # (reserved for any local assets)
└── README.md        # This file
```

---

## Sections in Order

1. **Top announcement bar** — address, phone, email
2. **Sticky navbar** with brand mark + 6 dropdown groups
3. **Hero** — welcome, CTAs, Mass-time quick cards
4. **About** — mission + parish stats (140 years, 7 weekly Masses, etc.)
5. **Mass & Prayer Schedule** — Weekend, Daily, Reconciliation, Adoration
6. **Parish News / Announcements** — Easter Message, VBS, Family Challenge
7. **Sacraments** — 7-card grid plus contact CTA
8. **Faith Formation & Youth Ministry** — combined section with new YM highlight
9. **Ministries & Societies** — Music, Cyrenian, Bereavement, Women, "Get Involved" CTA
10. **Outreach** — three image cards (Ukraine, Blessed Sacrament, Off the Streets)
11. **140th Anniversary** — celebration Mass, history booklet, "Share Your Memories"
12. **Stewardship** — Bishop's Appeal progress + Online Giving steps
13. **Clergy & Staff** — every staff member from the original page
14. **Weekly Bulletin** CTA banner
15. **Parish Registration** — Census form download
16. **Funeral & Advent Resources**
17. **Financial Information / Accountability Sunday**
18. **Contact + Safe Environments**
19. **Footer** with full sitemap, contact, and copyright

---

## How to View Locally

Just open `index.html` in any modern browser — no build tools required.

```powershell
# From the project folder
start index.html
```

For a tiny local server (optional, helps with smooth-scroll consistency):

```powershell
# Python (if installed)
python -m http.server 8000
# Then visit http://localhost:8000
```

---

## Customizing

- **Colors** — All theme colors live as CSS variables at the top of `styles.css` under `:root`. Edit `--burgundy`, `--gold`, `--cream`, etc.
- **Bishop's Appeal stats** — Update the four `<strong>` values in the `#bishops-appeal` section, and the `data-progress` attribute on `.progress__fill`.
- **Photos** — The Outreach section pulls images directly from the original `ststephentc.org` server. To self-host, download them into `assets/` and update the `<img src="">` paths.
- **Adding pages/links** — Simply add a new `<a href="...">` to the appropriate dropdown `<ul class="dropdown">` in `index.html`.

---

## Original Content Sources

All copy and links were faithfully transferred from:

- ststephentc.org/ (Home)
- ststephentc.org/?page_id=1284 (About)
- ststephentc.org/?page_id=2285 (Parish Registration)
- ststephentc.org/?page_id=1298 (Online Giving)
- ststephentc.org/?page_id=2268 (140th Anniversary)
- ststephentc.org/?page_id=163 (Clergy & Staff)
- ststephentc.org/?page_id=105 (Ministries & Societies)
- ststephentc.org/?page_id=130 (Music Ministry)
- ststephentc.org/?page_id=1216 (Cyrenian Solidarity)
- ststephentc.org/?page_id=1444 (Bereavement Ministry)
- ststephentc.org/?page_id=1643 (Women of St. Stephen)
- ststephentc.org/?page_id=216 (Sacraments)
- ststephentc.org/?page_id=2227 (Youth Ministry)
- ststephentc.org/?page_id=223 (Faith Formation)
- ststephentc.org/?page_id=1551 (Outreach)
- ststephentc.org/?page_id=288 (Weekly Bulletin)
- ststephentc.org/?page_id=326 (Financial Information)
- ststephentc.org/?page_id=636 (Funeral Resources)

---

Built with HTML + CSS + a sprinkle of vanilla JavaScript. No frameworks, no build step, no dependencies.
