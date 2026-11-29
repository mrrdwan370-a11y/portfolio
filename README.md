# Omar Radwan — Personal Portfolio

Premium bilingual (Arabic / English) developer portfolio for Omar Radwan,
AI Engineer & Python Backend Developer.

Stack: React 18, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React.
Arabic is the default language; the toggle switches to English and the layout
flips to full RTL/LTR. The choice is remembered in `localStorage`, and
`?lang=en` / `?lang=ar` in the URL force a language (handy for sharing).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Node 18+ is required.

## What is real and what is a placeholder

- **DEEPGUARD AI**, **EduMind AI** and **CareerPilot AI** are deployed and
  running. Their cards use live screenshots of the real sites and their real
  links. CareerPilot has no public repository, so the card says "Repo not
  public" instead of linking somewhere invented.
- **AI Quiz Generator**, **AI Study Hub**, **Emergency Reporting System** and
  **NetControl** are concepts from Omar's own plan. They have no public code
  or demo, so the cards are marked "In progress" and carry no links.
- **Certificates** section is ready but deliberately empty. Nothing is listed
  before it has been earned.
- **CV button**: `profile.cvUrl` in `src/data/profile.js` is `null`, so the
  button shows an honest "not uploaded yet" notice instead of a dead link.
- **Contact form**: this is a static site with no email backend. Submitting
  validates the fields and opens the visitor's own mail app with the message
  filled in. Nothing is silently pretended to send.

## Adding the CV

1. Put the file in `public/cv/` (for example `public/cv/omar-radwan-cv.pdf`).
2. In `src/data/profile.js` set `cvUrl: asset('cv/omar-radwan-cv.pdf')`.

## Changing the photo

Replace `public/img/omar.jpg` with another 4:5 portrait (about 880×1100 px
works well). No code change needed.

## Deploying

The site is a static build and is hosted on GitHub Pages at
<https://mrrdwan370-a11y.github.io/portfolio/>.

- `main` branch: source code.
- `gh-pages` branch: the built site that GitHub Pages serves.
- `base: '/portfolio/'` in `vite.config.js` matches the project-page URL.

To publish an update:

```bash
npm run build
cd dist && git init && git checkout -b gh-pages
git add -A && git commit -m "build"
git push -f https://github.com/mrrdwan370-a11y/portfolio.git gh-pages
```

Any static host works too (Vercel, Netlify, Cloudflare Pages); only the
`base` value needs to change if the site is served from a domain root.

## Structure

```
src/
  components/       Navbar, Hero, About, Skills, Projects, Education, Contact, Footer, UI primitives
  data/             profile.js, projects.js, skills.js (all content lives here)
  i18n/             translations.js (every string in both languages) + LanguageContext
  styles/           Tailwind layers and design tokens
public/img/         portrait, project screenshots, Open Graph image
```
