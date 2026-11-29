// Single source of truth for personal details. No invented facts.
export const profile = {
  name: { en: 'Omar Radwan', ar: 'عمر رضوان' },
  email: 'mrrdwan370@gmail.com',
  github: 'https://github.com/mrrdwan370-a11y',
  linkedin: 'https://www.linkedin.com/in/omar-radwan-86549b334',
  // Set this to the public path of the CV once the file exists, e.g. asset('cv/omar-radwan-cv.pdf').
  // While it is null the CV button shows an honest "not uploaded yet" state instead of a dead link.
  cvUrl: null,
}

export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
