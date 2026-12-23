// Images live in src/assets/images/. Drop a file in with the right base name
// (any of jpg / jpeg / png / webp / avif / gif / svg) and it appears on the site.
// Missing images are simply skipped in production, and shown as dashed
// placeholders while running `npm run dev` so you can see where they go.

const files = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp,avif,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif', 'svg']

/** getImage('projects/kheti-sathi-1') -> URL string, or null if the file is missing */
export function getImage(base) {
  for (const ext of EXTENSIONS) {
    const url = files[`../assets/images/${base}.${ext}`]
    if (url) return url
  }
  return null
}

export function hasImage(base) {
  return Boolean(getImage(base))
}

const resumes =import.meta.glob('../assets/resume/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** URL of the first PDF in src/assets/resume/, or null */
export function getResume() {
  return Object.values(resumes)[0] ?? null
}
