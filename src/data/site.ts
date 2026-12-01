// Global site details. Replace placeholder values (marked TODO) when Tosin confirms them.

export const site = {
  name: 'Oyegunle Tosin',
  brand: 'Justice',
  tagline: 'Drawn in charcoal and graphite pencils. Shot in light.',
  location: 'Nigeria', // TODO: confirm city
  email: 'hello@justicemedia.example', // TODO: real email
  phone: '+234 000 000 0000', // TODO: real phone / WhatsApp
  whatsapp: '', // TODO: e.g. "2348000000000" — enables the WhatsApp button
  socials: [
    { label: 'Instagram', handle: '@justicemedia_', href: 'https://www.instagram.com/justicemedia_/' },
    { label: 'TikTok', handle: '@oyegunletosin', href: 'https://www.tiktok.com/@oyegunletosin' },
    { label: 'YouTube', handle: '@Oyegunle_tosin', href: 'https://www.youtube.com/@Oyegunle_tosin' },
    { label: 'Facebook', handle: 'Justice', href: '#' }, // TODO: page URL
  ],
} as const
