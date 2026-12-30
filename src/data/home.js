/* Homepage-specific content: stats, logo strip, explore links. */

export const HERO_STATS = [
  { count: 50, prefix: '$', suffix: 'K+', display: '50', label: 'Raised' },
  { count: 5, suffix: '+', display: '5', label: 'UN forums presented' },
  { count: 1000, suffix: 's', display: '1000', label: 'Impacted' },
]

export const LOGO_MARQUEE = [
  { src: '/assets/images/helicyn_logo.png', alt: 'Helicyn' },
  { src: '/assets/images/genisom_ai_logo.webp', alt: 'Genisom AI' },
  { src: '/assets/images/un_logo.png', alt: 'United Nations' },
  { src: '/assets/images/aws_logo.png', alt: 'Amazon Web Services' },
  { src: '/assets/images/upenn_logo.png', alt: 'UPenn' },
  { src: '/assets/images/johns_hopkins_logo.png', alt: 'Johns Hopkins CTY' },
  { src: '/assets/images/shad_logo.png', alt: 'SHAD Canada' },
  { src: '/assets/images/ucc_logo.png', alt: 'Upper Canada College' },
  { src: '/assets/images/kids_to_kids_logo.png', alt: 'KidsToKids' },
  { src: '/assets/images/ib_logo.png', alt: 'IB' },
]

export const EXPLORE_LINKS = [
  {
    to: '/about',
    num: '01',
    title: 'About',
    text: 'The path from Toronto to Berkeley: trajectory, education, and a few different lenses.',
  },
  {
    to: '/experience',
    num: '02',
    title: 'Experience',
    text: 'Leading, building, presenting: the timeline, the proof, and the builder stack.',
  },
  {
    to: '/speaking',
    num: '03',
    title: 'Public Stage',
    text: 'UN, UNESCO and Climate Week presentations, plus AI infrastructure events with Helicyn.',
  },
  {
    to: '/contact',
    num: '04',
    title: 'Contact',
    text: 'Building something technical, weird, or ambitious? Send it. Replies within 48 hours.',
  },
]
