# Omar Hatem Mohamed — Portfolio

Personal portfolio of an AI & machine learning engineer. A static site: plain HTML, CSS and JavaScript, no build step.

**Live:** https://omarhatem44.github.io

## Sections

| # | Section | What happens |
|---|---|---|
| 00 | Hero | Portrait in front of a slow 3D ring of project screenshots |
| 01 | Why me | Pinned: a blue screen shrinks into an arched door, four counters draw in |
| 02 | About | Rounded card grows to full screen, statement lights up word by word |
| 03 | Selected work | Pinned 3D coverflow of real project screenshots |
| 04 | Core projects | Full-screen project panels stacking over each other |
| 05 | Skills | Physics balls (Matter.js) you can drag and throw |
| 06 | Journey | Pinned dial that turns through education and experience |
| 07 | Recognition | Big numbers rolling one after another, certifications list |
| 08 | Contact | Copy-to-clipboard e-mail, links, local time |

## Edit the content

Every word, number, link and image path is in **`assets/js/content.js`**. You never need to touch the other files to change text.

- **Photo:** replace `assets/img/portrait.webp` (transparent background, about 1200 px tall), or point `portrait` in `content.js`.
- **Project screenshots:** drop images into `assets/img/work/` and point to them in `content.js` → `work.items`.
- **Résumé:** replace `assets/docs/Omar_Hatem_Mohamed_CV.pdf`.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a public repository named `omarhatem44.github.io`.
2. Push these files to its `main` branch.
3. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.

## Structure

```
index.html                 page shell (empty sections, filled by render.js)
assets/
  css/tokens.css           fonts, colours, sizes
  css/base.css             reset and shared text styles
  css/components.css       nav, pills, browser window, project visuals
  css/sections.css         one block per section + responsive rules
  js/content.js            ALL the content
  js/render.js             builds the markup from content.js
  js/sections/*.js         motion for each section (one file per section)
  js/main.js               smooth scroll + starts every section
  vendor/                  GSAP, ScrollTrigger, Lenis, Matter.js (local copies)
  fonts/                   Newsreader, Inter Tight, Space Mono, Mrs Saint Delafield
  img/                     portrait, favicon, social image, project screenshots
  docs/                    résumé PDF
```

## Accessibility

Respects `prefers-reduced-motion` (no smooth scrolling, no ambient motion, skills shown as a static grid), keyboard focus styles, a skip link, and alt text on images.

## Credits

Built with open-source libraries; see [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
