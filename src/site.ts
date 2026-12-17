// Contact details, dates and links shared by every language version.
export const site = {
  url: 'https://stanislaw.latwo.eu',
  email: 's.buczacki@gmail.com',
  phone: '+380981980898',
  phoneFormatted: '+38 098 198 08 98',
  linkedin: 'https://www.linkedin.com/in/buczacki/',
  socials: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/s.buczacki' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/s.buczacki/' },
  ],
} as const;

// Day the article with the calculator goes live. Shown on the page and used in its structured data.
export const stockPublished = '2026-12-17';

// Last real change of the texts. Goes to the sitemap; do not bump it for code-only changes.
export const contentUpdated = '2026-12-17';
