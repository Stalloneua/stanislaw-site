// Contact details and links shared by every language version.
// Leave email empty to hide the email link and the contact form.
export const site = {
  url: 'https://stanislaw.latwo.eu',
  email: 's.buczacki@gmail.com',
  phone: '+380981980898',
  phoneFormatted: '+38 098 198 08 98',
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/buczacki/' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/s.buczacki' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/s.buczacki/' },
    // The Institute's channel, not a personal account: the label comes from ui.telegram.
    { id: 'telegram', label: '', href: 'https://t.me/eauto1' },
  ],
} as const;
