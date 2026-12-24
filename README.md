# Udit Adhikari: Portfolio

Single-page dark "technical" portfolio. React + Vite + Tailwind CSS v4 + Framer Motion.
Contact form submissions are handled by Formspree.

```
npm ci
npm run dev         # http://localhost:5173
npm run lint
npm run build       # outputs dist/
```

## Local setup

Install Node.js (Vite 8 requires Node.js 20.19+ or 22.12+), then open this folder
in VS Code. Workspace settings add Node.js to new integrated terminals. In
PowerShell, use `npm.cmd` if your execution policy blocks `npm.ps1`:

```
npm.cmd ci
npm.cmd run dev
```

To start the server without typing the command, press **Ctrl+Shift+P**, choose
**Tasks: Run Task**, then select **Portfolio: Start dev server**. Alternatively,
open a new integrated terminal and run `npm.cmd run dev`. If Node was installed
after VS Code opened, reload the VS Code window first so the terminal picks up
the workspace PATH setting.

If PowerShell still says `npm.cmd` is not recognized, add the Node.js
installation folder to PATH for that terminal:

```
$env:Path = "C:\Program Files\nodejs;$env:Path"
```

Keep the dev-server terminal open and visit the URL Vite prints (usually
`http://localhost:5173/`). To stop it, press **Ctrl+C** in that terminal.

The frontend uses responsive layouts for desktop, tablet, and mobile screens.
Docker is not required: the frontend runs on Node.js, while Cloudflare Pages and
Workers provide hosting for deployment. No local container setup is needed.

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

The original frontend ZIP is kept locally in `archives/` and excluded from Git
so the 70 MB archive is not added to the source repository.

Also optional: `public/og-image.png` (1200×630) for link previews, then uncomment the tags in `index.html`.

## Deploy the site (Cloudflare Pages, free)

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command `npm run build`, output directory `dist`.
4. **Custom domain**: Pages project → Custom domains → add `uditadhikari.com.np`.
   Cloudflare will tell you which DNS records to create; make them in your `.com.np` registrar's DNS panel,
   or move the domain's nameservers to Cloudflare if the registrar allows it. (Apex domains usually need
   Cloudflare nameservers; a `www.` subdomain only needs a CNAME.) Until the domain is approved, the free
   `*.pages.dev` address works.

Render is not needed. Its free tier sleeps and the first visit can take ~30 s, which looks bad to recruiters.

## Contact form (Formspree)

The React form uses Formspree form ID `mzegkndd` via `@formspree/react`.
Submissions go directly from the browser to Formspree; the Cloudflare Worker
in `worker/` is not used by the current contact form. The success message means
Formspree accepted the submission, not that its notification email reached the
inbox. In the Formspree dashboard, confirm the submission appears, notifications
are enabled for `uditadhikari333@gmail.com`, and that recipient verification is
complete. Check Spam/Promotions if notifications still do not arrive.

The `_gotcha` hidden field is a honeypot. Formspree may require email
verification or approval before delivering submissions.

## Notes for Copilot / further work

- Light/dark toggle is not implemented (dark only, by design).
- `src/components/Projects.jsx` holds the project cards and modal; `src/components/NeuralBg.jsx` is the hero animation.
- Phone number is intentionally **not** shown on the site (spam/privacy). Add it in `Contact.jsx` if you want it.
