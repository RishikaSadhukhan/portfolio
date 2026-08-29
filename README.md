# Rishika Sadhukhan — Portfolio

A single-page portfolio site built with **React + Vite** and plain **CSS Modules**.
No backend, no database, no UI framework — it builds to a folder of static files
that any free host will serve.

---

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

The dev server prints a local URL (default `http://localhost:5173`).

```bash
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally to check it
```

---

## Project structure

```
src/
  components/     one component per section, each with its own .module.css
    Navbar        top bar + mobile menu
    Hero          split FULL-STACK / DEVELOPER lockup, CTA, social links
    TechStrip     the thin technology band under the hero
    About         section shell: intro, skills, portrait
    Skills        the five grouped technology cards
    Experience    section shell for the two roles
      ReffConnectExperience    workflow panel + two-track diagram
      ThreeSkillExperience     the three summary cards
    Projects      section shell
      ProjectCard one featured project
    Contact       contact panel
    Footer
    Icons.jsx     inline SVG icons (no icon dependency)
  data/           all copy and lists live here, not in the components
    profile.js    name, links, nav items, tech strip
    skills.js     skill groups
    experience.js both roles, the workflow tracks, the 3Skill cards
    projects.js   the three featured projects
  styles/
    global.css    design tokens, reset, shared layout helpers
  assets/
    rishika.jpg   portrait (640x640, ~50 KB)
```

To change wording, a link, a skill or a project, edit the matching file in
`src/data/` — you should not need to touch a component.

---

## Deploying

The build is fully static. `vite.config.js` sets `base: './'`, so the same
`dist/` folder works on all three hosts below, including GitHub Pages project
sites served from a subpath.

### Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects Vite automatically. Confirm:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy. Every push to the default branch redeploys.

> If the repo root is not this folder, set **Root Directory** to the folder
> containing `package.json`.

### Netlify

1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy.

Or drag-and-drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
for a one-off deploy with no repository at all.

A `netlify.toml` is included, so the build settings are picked up automatically.

### GitHub Pages

**Option A — GitHub Actions (recommended).** The workflow at
`.github/workflows/deploy.yml` builds the site and publishes it on every push
to `main`. Enable it once:

1. Push the repository to GitHub.
2. Go to **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**.
3. Push to `main`. The site appears at
   `https://<username>.github.io/<repository>/`.

**Option B — manual.**

```bash
npm run build
npx gh-pages -d dist
```

Then set **Settings → Pages → Source** to the `gh-pages` branch.

---

## Notes

- **Fonts** load from Google Fonts (JetBrains Mono + Space Grotesk). Nothing
  else is fetched at runtime.
- **Navigation** uses real anchors (`#about`, `#experience`, `#projects`,
  `#contact`) with CSS `scroll-behavior: smooth` and a scroll offset, so it
  works without JavaScript. The mobile menu closes and then scrolls, because
  collapsing the panel mid-scroll would otherwise cancel it.
- **Accessibility:** semantic landmarks, real buttons and links, alt text on
  the portrait, visible focus rings, and `prefers-reduced-motion` is respected.
- **Responsive** down to 375px. The workflow diagram reflows from six columns
  to three, then two, then a single vertical column on phones.
- **No animation library yet** — the component and CSS structure is kept flat
  and predictable so scroll animations can be layered on in a later pass.
