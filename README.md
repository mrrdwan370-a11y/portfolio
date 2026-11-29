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
- **CV**: two real one-page PDFs, `public/cv/cv-en.pdf` and `public/cv/cv-ar.pdf`,
  built from the same content. The download button in the hero serves the file
  that matches the page language and names it `Omar-Radwan-CV-EN.pdf` /
  `Omar-Radwan-CV-AR.pdf`. If a language ever has no file, the button falls
  back to the "not uploaded yet" notice instead of a dead link.
- **Contact form**: it really sends. The form posts to Web3Forms, which delivers
  the message to `mrrdwan370@gmail.com` with the visitor's address as reply-to,
  and the page shows a real success or error state based on the response. See
  "The contact form" below.

## The CV

`public/cv/cv-en.pdf` and `public/cv/cv-ar.pdf` are the two one-page A4 CVs.
They carry the same content: profile, three live projects with their real links,
education, the six skill areas, and a languages line. The Arabic one is set
right-to-left in IBM Plex Sans Arabic, the English one in Space Grotesk and
Inter, and both use the site's purple-to-blue accent on a light page so they
print cleanly. Text is selectable and every font is embedded in the file.

To replace a CV, overwrite the matching PDF and rebuild. To add a third
language, add its file to `public/cv/`, then extend `cvUrl` and `cvFileName` in
`src/data/profile.js`.

## Changing the photo

Replace `public/img/omar.jpg` with another 4:5 portrait (about 880×1100 px
works well). No code change needed.

## Explainer videos

Eighteen short screen-recorded explainers sit behind the skills grid and the
project cards. They are the heaviest thing on the site (about 33 MB in total),
so none of them is fetched until the visitor asks for it.

- `public/videos/<id>.mp4` (1280x720, H.264 + AAC) with a matching
  `public/videos/<id>.jpg` poster (960x540). The `<id>` is the key the skill or
  project refers to (`python`, `deepguard`, `careerpilot`, ...).
- `npm run videos` (also run automatically before `dev` and `build`) scans that
  folder and writes `src/data/videos.json`. Only ids with both an `.mp4` and a
  `.jpg` are listed, so a skill or project whose files are missing simply keeps
  its plain chip: no player is rendered and nothing 404s.
- `src/components/VideoPlayer.jsx` shows the poster first. There is no
  `<video>` element in the page and no `preload` request until the poster is
  clicked; then the file is fetched, `play()` is called, and the frame stays a
  fixed 16:9 box so nothing on the page moves. Escape closes it and puts focus
  back on the poster, and the poster is a real button so it works by keyboard.
- Every clip is narrated in English, so the Arabic page says so under the
  player instead of pretending otherwise.

To add or replace a clip, drop the pair in `public/videos/` and rebuild. To
remove one, delete both files and rebuild; the site falls back to the plain
chip automatically.

## The contact form

The form in the contact section posts JSON to `https://api.web3forms.com/submit`
with the access key in `src/data/contact.js`. Web3Forms forwards the message to
Omar's inbox (free tier: 250 submissions a month, no card) and sets the
visitor's email as reply-to, so replying in Gmail answers the visitor directly.

- The access key is a public key by design: it is meant to sit in client code and
  can only deliver to the address the form was registered with. No private
  secret lives in this repository.
- Spam: a hidden `company-website` field is never filled by a person; when it has
  a value the submit is dropped before any request is made. Web3Forms also runs
  its own filtering.
- States: the button disables and shows a spinner while sending, a green panel
  confirms delivery, and a red panel with the email address appears if the
  request fails. Nothing is faked.
- To point the form somewhere else, create a form at web3forms.com with the new
  address and swap `WEB3FORMS_ACCESS_KEY` in `src/data/contact.js`.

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
  components/       Navbar, Hero, About, Skills, Projects, Education, Contact, Footer, VideoPlayer, UI primitives
  data/             profile.js, projects.js, skills.js, videos.js, contact.js (all content lives here)
  i18n/             translations.js (every string in both languages) + LanguageContext
  styles/           Tailwind layers and design tokens
public/cv/          cv-en.pdf and cv-ar.pdf (one-page A4, one per language)
public/img/         portrait, project screenshots, Open Graph image
public/videos/      18 explainer clips + poster frames (generated videos.json)
```
