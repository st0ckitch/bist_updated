# BIST — British International School of Tbilisi (Redesign)

Editorial redesign of the BIST website built on top of the original WordPress/Elementor mirror.

## Live preview

When GitHub Pages is enabled on this repo, the site will be available at:

**https://st0ckitch.github.io/bist_updated/**

To enable Pages, go to **Settings → Pages**, set source to **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**.

## Local preview

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321/.

## Design system

- **Display**: Newsreader (variable serif, italic available)
- **Body**: Geist (300–700)
- **Micro/meta**: JetBrains Mono
- **Palette**: navy `#0B1B3A` · oxblood `#7A1F2B` · gold `#B8924E` · paper `#FAF6EC` · parchment `#F2EBDB`
- **All styles**: `wp-content/redesign/redesign.css`
- **All JS**: `wp-content/redesign/redesign.js`

The redesign builds a new editorial header (topbar + brand + nav with hover dropdowns + CTAs) in JavaScript at runtime, replacing the original Elementor header entirely.

## Restructured pages

44 subpages restructured with bespoke editorial content in addition to the homepage:

- Admissions group — admissions, how-to-apply, faq, open-days, scholarship
- About group — our-team, staff, philosophy-and-values, policies, welcome-from-the-principal
- Programmes — programmes overview, early-years, primary-ks12, secondary-ks3, secondaryks4, sixth-form, assessment, eal-support
- Beyond classroom — extra-curricular, school-trips, school-events, outdoor-learning, international-award
- News — news, gallery, newsletter, social-media
- Utility — career, vacancy-list, calendar, bist-school-bus-service, summer-camp
- News articles — lions-literary, iii-international-research, tedx-lisi-lake-youth, junior-theatre, lunar-new-year, etc.

Plus the destinations and sixth-form bespoke pages.
