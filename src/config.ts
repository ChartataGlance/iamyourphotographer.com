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
  { slug: 'weddings', shoot: 'Wedding', title: 'Weddings', single: 'Wedding', blurb: 'Ceremonies, receptions & full-day stories',
    description: 'Wedding photographer in London and across the UK – ceremonies, receptions and full-day stories told with natural, relaxed photos.',
    text: [
      'A wedding is a story with a beginning, middle and end – the nerves and laughter while getting ready, the ceremony, the speeches and the dance floor. I photograph the whole day so you can relive it, not just a handful of posed moments.',
      'Coverage can be anything from a short civil ceremony to a full day with the evening reception, in London or anywhere in the UK. We plan the timings, family groups and must-have shots together beforehand.',
      'Your photos are edited by hand and delivered in an online gallery to download, share and print.',
    ] },
  { slug: 'events', shoot: 'Event', title: 'Events', single: 'Event', blurb: 'Birthdays, private functions & corporate',
    description: 'Event photographer in London for birthdays, private functions and corporate events – candid photos of guests, speeches and atmosphere.',
    text: [
      'Big birthday, family celebration, private dinner or company event – I capture the people, the details and the moments that make it feel like your occasion.',
      'I work quietly in the background for candid shots, then step in for group photos and key moments such as speeches, cake cutting or awards. We agree the running order and important guests before the day.',
      'Edited photos arrive in an online gallery, ready for sharing with guests, social media or internal newsletters.',
    ] },
  { slug: 'portraits', shoot: 'Portrait', title: 'Portraits', single: 'Portrait', blurb: 'Personal branding, profiles & family',
    description: 'Portrait photographer in London for personal branding, profile photos and family portraits – relaxed sessions, natural results.',
    text: [
      'Whether you need a new profile photo, personal branding images for your business or relaxed family portraits, the aim is the same: photos that look like you on a good day.',
      'Sessions are easy-going, with simple guidance on posing and expression. We can shoot outdoors in London, at home, in your office or at a location that suits your style.',
      'You pick your favourites from an online gallery and each one is retouched with a natural finish.',
    ] },
  { slug: 'brand', shoot: 'Brand', title: 'Brand', single: 'Brand', blurb: 'Website, social media & business content',
    description: 'Brand photographer in London for websites, social media and business content – your team, products, premises and work in action.',
    text: [
      'Good photos make a business look trustworthy online. I create images of your team, premises, products and work in action for your website, social media, listings and marketing.',
      'Before the shoot we plan a simple shot list around where the photos will be used, so you get a consistent set rather than a random mix. Shoots usually take place at your business in London.',
      'Images are edited and delivered in sizes ready for web, social media and print.',
    ] },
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
