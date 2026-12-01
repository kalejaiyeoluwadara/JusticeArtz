// Services & pricing. Prices are left as null until Tosin sets them;
// null renders as "Price on request".

export interface Service {
  id: string
  name: string
  summary: string
  price: number | null // in Naira
  unit?: string
  includes: string[]
  turnaround: string
}

export interface ServiceGroup {
  id: 'drawing' | 'film'
  title: string
  intro: string
  services: Service[]
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'drawing',
    title: 'Pencil commissions',
    intro: 'Hand-drawn portraits from your photos, finished in charcoal and graphite on archival paper.',
    services: [
      { id: 'a4', name: 'Single portrait — A4', summary: 'One subject, head and shoulders.', price: null, includes: ['1 subject', 'Progress photo for approval', 'Digital scan'], turnaround: '1–2 weeks' },
      { id: 'a3', name: 'Detailed portrait — A3', summary: 'One or two subjects with fuller detail.', price: null, includes: ['Up to 2 subjects', 'Sketch approval stage', 'High-res scan'], turnaround: '2–3 weeks' },
      { id: 'a2', name: 'Statement piece — A2', summary: 'Groups, full figures or complex scenes.', price: null, includes: ['Up to 4 subjects', 'Two approval stages', 'Framing on request'], turnaround: '3–5 weeks' },
    ],
  },
  {
    id: 'film',
    title: 'Video production',
    intro: 'Shot, edited and graded in-house, from a single day of coverage to a finished music video.',
    services: [
      { id: 'event', name: 'Event coverage', summary: 'Weddings, birthdays, conferences.', price: null, unit: 'per day', includes: ['Full-day coverage', '3–5 min highlight film', 'Social cut (60s)'], turnaround: '2–3 weeks' },
      { id: 'music', name: 'Music video', summary: 'Concept to final grade.', price: null, includes: ['Creative treatment', '1–2 shoot days', 'Edit & colour grade'], turnaround: '3–4 weeks' },
      { id: 'brand', name: 'Brand film', summary: 'Short films for businesses and creators.', price: null, includes: ['Planning call', 'Half-day shoot', 'Two aspect ratios (16:9 & 9:16)'], turnaround: '1–2 weeks' },
    ],
  },
]

export const process = [
  { title: 'Brief', text: 'Tell me what you want, send references and agree on size or scope.' },
  { title: 'Deposit', text: 'A deposit books your slot on the calendar.' },
  { title: 'Draft', text: 'You approve a sketch, storyboard or rough cut before final work begins.' },
  { title: 'Delivery', text: 'Final piece delivered, framed or exported, ready to share.' },
]

export const faqs = [
  { q: 'Can you draw from an old or low-quality photo?', a: 'Usually, yes. Clear, well-lit photos give the best result. Send what you have and I will tell you honestly what is possible.' },
  { q: 'Do you deliver outside your city?', a: 'Drawings can be shipped. Video shoots outside the city include travel costs in the quote.' },
  { q: 'How do I pay?', a: 'Bank transfer. A deposit secures the booking and the balance is due on delivery.' },
]
