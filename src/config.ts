// Edit your details here. Empty strings are hidden on the site.
export const site = {
  name: 'I Am Your Photographer',
  short: 'I Am Your',
  domain: 'iamyourphotographer.com',
  url: 'https://iamyourphotographer.com',
  tagline: 'Photography that feels personal',
  intro: 'Weddings, events, portraits and brand stories – captured with care, clarity and cinematic colour.',
  location: 'Based in London · covering London and the UK.',
  photographer: 'your photographer',
  // true while free stock (CC0) sample photos are used – shows a small note in the footer
  sampleImages: true,
  bookingNote: 'Now taking bookings',
  email: '',
  phone: '',
  whatsapp: '447493222493', // digits only
  instagram: '',
  facebook: '',
  welcome: 'Relaxed direction, professional coverage on the day, careful editing and a beautiful online gallery – from first message to final delivery.',
  about: [
    'I photograph weddings, events, family moments, portraits and brands across London and the UK. I love the real moments – the nervous laugh, the proud look across the room, the light falling just right.',
    'Booking is simple: message me on WhatsApp, we plan the style, timing and must-have shots together, and you get clearly agreed prices before anything is booked.',
  ],
  // Real client reviews only. The section is hidden while this list is empty.
  reviews: [] as { quote: string; name: string; detail?: string }[],
};

// Categories: folder name in src/photos/<slug>/ and gallery page /gallery/<slug>/
export const categories = [
  { slug: 'weddings', shoot: 'Wedding', title: 'Weddings', blurb: 'Ceremonies, receptions & full-day stories' },
  { slug: 'events', shoot: 'Event', title: 'Events', blurb: 'Birthdays, private functions & corporate' },
  { slug: 'portraits', shoot: 'Portrait', title: 'Portraits', blurb: 'Personal branding, profiles & family' },
  { slug: 'brand', shoot: 'Brand', title: 'Brand', blurb: 'Website, social media & business content' },
];

// Booking steps shown on the home page
export const steps = [
  { t: 'Chat', d: 'Tell me about your event, location and shoot idea.' },
  { t: 'Plan', d: 'We shape the style, timing, people and must-have shots.' },
  { t: 'Agree', d: 'Package, price and booking details confirmed clearly.' },
  { t: 'Shoot', d: 'Relaxed direction and professional coverage on the day.' },
  { t: 'Edit', d: 'Colour correction, clean finishing and careful selection.' },
  { t: 'Deliver', d: 'High-resolution images in a private online gallery.' },
];
