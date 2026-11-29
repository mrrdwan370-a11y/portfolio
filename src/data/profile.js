// Single source of truth for personal details. No invented facts.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const profile = {
  name: { en: 'Omar Radwan', ar: 'عمر رضوان' },
  email: 'mrrdwan370@gmail.com',
  github: 'https://github.com/mrrdwan370-a11y',
  linkedin: 'https://www.linkedin.com/in/omar-radwan-86549b334',
  // One PDF per language, both built from the same content. The download button
  // serves the file that matches the page language.
  cvUrl: {
    en: asset('cv/cv-en.pdf'),
    ar: asset('cv/cv-ar.pdf'),
  },
  cvFileName: {
    en: 'Omar-Radwan-CV-EN.pdf',
    ar: 'Omar-Radwan-CV-AR.pdf',
  },
}
