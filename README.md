# Udit Adhikari: Portfolio

Single-page dark "technical" portfolio. React + Vite + Tailwind CSS v4 + Framer Motion.
Contact form is handled by one small JavaScript Cloudflare Worker (`worker/`).

```
npm ci
npm run dev         # http://localhost:5173
npm run lint
npm run build       # outputs dist/
```

## Local setup

Install Node.js (Vite 8 requires Node.js 20.19+ or 22.12+), then open this folder
in VS Code and run the commands above in its integrated terminal. In PowerShell,
use `npm.cmd` if your execution policy blocks `npm.ps1`:

```
npm.cmd ci
npm.cmd run dev
```

If PowerShell says `npm.cmd` is not recognized, add the standard Node.js
installation folder to PATH for that terminal:

```
$env:Path = "C:\Program Files\nodejs;$env:Path"
```

Keep the dev-server terminal open and visit the URL Vite prints (usually
`http://localhost:5173/`). To stop it, press **Ctrl+C** in that terminal.

The contact form works without local configuration by opening the visitor's
email app. To test it against a deployed Worker, copy `.env.example` to
`.env.local` and set `VITE_CONTACT_ENDPOINT` to the Worker URL. For PowerShell:

```
Copy-Item .env.example .env.local
```

Never put API keys in `VITE_` variables: those are included in the browser
build. Keep Worker secrets in Wrangler secrets or the ignored `worker/.dev.vars`
file for local Worker development.

## Python environment and dependencies

This project does not use Python: the website uses Node.js/npm, and
`worker/src/index.js` is a JavaScript Cloudflare Worker. No Python virtual
environment or packages are needed to run, build, or deploy it. The root
`requirements.txt` is intentionally empty apart from this note; frontend
dependencies are declared in `package.json` and locked in `package-lock.json`.

The Worker currently uses `worker/wrangler.toml` and JavaScript. Cloudflare's
Pyodide constraints only apply if the Worker is intentionally rewritten in
Python; in that case, add its Python dependencies and Worker-specific
configuration under `worker/`, and keep packages that require native compiled
extensions outside the Worker.

## Where to edit things

| What | Where |
| --- | --- |
| **All text**: bio, skills, projects, certificates, timeline | `src/data.js` |
| Spots that need *your* facts are marked `✏️ EDIT` | `src/data.js` (project `role`, `results`, skill levels, GPA scale) |
| Colours / fonts | `src/index.css` (`@theme` block) |
| Page title, description, SEO | `index.html` |

## Images

Put image files directly under `src/assets/images/` in the matching subfolder below. Keep the filename
base (without its extension) the same as the image name in `src/data.js`; `.jpg`, `.jpeg`, `.png`,
`.webp`, `.avif`, `.gif` and `.svg` are supported. For a new gallery photo, add its `name` and
caption to `gallery.moments` in `src/data.js`. Gallery groups with no available photos stay hidden.

```
src/assets/images/
  profile.jpg                         hero portrait
  projects/                           project screenshots and diagrams
  certs/                              certificate and badge images
  gallery/                            event photos and participation cards
src/assets/resume/Udit_Adhikari_Resume.pdf             adds a "Resume (PDF)" button automatically
```

Tips: keep each image under ~400 KB (squoosh.app), crop out ID/serial numbers on certificates, and
add a `verifyUrl` in `src/data.js` for any certificate that has an online verification page.
Certificate PDFs linked by the site live in `public/certificates/`; keep their filenames unchanged
unless you also update the `pdf` path in `src/data.js`.

Also optional: `public/og-image.png` (1200×630) for link previews, then uncomment the tags in `index.html`.

## Deploy the site (Cloudflare Pages, free)

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command `npm run build`, output directory `dist`.
4. Add the environment variable `VITE_CONTACT_ENDPOINT` (your Worker URL, see below) and redeploy.
5. **Custom domain**: Pages project → Custom domains → add `uditadhikari.com.np`.
   Cloudflare will tell you which DNS records to create; make them in your `.com.np` registrar's DNS panel,
   or move the domain's nameservers to Cloudflare if the registrar allows it. (Apex domains usually need
   Cloudflare nameservers; a `www.` subdomain only needs a CNAME.) Until the domain is approved, the free
   `*.pages.dev` address works.

Render is not needed. Its free tier sleeps and the first visit can take ~30 s, which looks bad to recruiters.

## Deploy the contact form (Cloudflare Worker)

```
cd worker
npx wrangler login
npx wrangler secret put RESEND_API_KEY      # create a free key at resend.com
npx wrangler deploy                         # prints https://udit-portfolio-contact.<you>.workers.dev
```

- Put that URL in `VITE_CONTACT_ENDPOINT` (Pages environment variable, and `.env.local` for local testing).
- In `worker/wrangler.toml`, make sure `ALLOWED_ORIGINS` contains your real site URL(s).
- The Worker is JavaScript; its dependencies/configuration do not use Python's `requirements.txt`.
- With Resend's default sender `onboarding@resend.dev`, mail can only be delivered to the address you signed
  up to Resend with. That is fine here since it is your own inbox.
- Until `VITE_CONTACT_ENDPOINT` is set, the form falls back to opening the visitor's email app.
- Spam protection: honeypot field, origin allow-list and length limits. If spam appears, add Cloudflare Turnstile.

## Notes for Copilot / further work

- Light/dark toggle is not implemented (dark only, by design).
- `src/components/Projects.jsx` holds the project cards and modal; `src/components/NeuralBg.jsx` is the hero animation.
- Phone number is intentionally **not** shown on the site (spam/privacy). Add it in `Contact.jsx` if you want it.
