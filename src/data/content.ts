/**
 * CREVELLO — APPROVED CONTENT
 * Every string in this file is taken verbatim from the approved source
 * (https://crevello.my.canva.site/) — page copy, sample documents, boards and
 * contact details. Nothing here is invented. If copy changes, it changes here.
 */

export const site = {
  name: 'Crevello',
  descriptor: 'Integrated Marketing Firm', // from the approved logo lockup
  title: 'The Crevello Advantage',
  description:
    'Discover how Crevello partners with business owners to build momentum through advisory, digital solutions, and marketing. Let’s bring your vision to life.',
  location: 'Greater Toronto Area',
  locationLong: 'Greater Toronto Area, Canada',
  phone: { display: '(289) 387 0368', href: 'tel:+12893870368' },
  email: { display: 'crevello.ca@gmail.com', href: 'mailto:crevello.ca@gmail.com' },
  web: { display: 'www.crevello.ca', href: 'https://www.crevello.ca/' },
  sampleSite: { display: 'teamfinancials.ca', href: 'https://teamfinancials.ca/' },
} as const;

export const nav = {
  primary: [
    { label: 'Why Crevello', href: '#why' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Services', href: '#advisory' },
    { label: 'Selected Work', href: '#work' },
  ],
  menu: [
    { label: 'The Advantage', href: '#top', num: '00', image: 'media/img/work-02.webp' },
    { label: 'Why Crevello', href: '#why', num: '01', image: 'media/img/founders.webp' },
    { label: 'Expertise', href: '#expertise', num: '02', image: 'media/img/expertise.webp' },
    { label: 'Services', href: '#advisory', num: '03', image: 'media/img/advisory-01.webp' },
    { label: 'Selected Work', href: '#work', num: '04', image: 'media/img/photo-01.webp' },
    { label: 'Contact', href: '#contact', num: '05', image: 'media/img/campaign-phone.webp' },
  ],
} as const;

export const hero = {
  headline: ['The Crevello', 'Advantage'],
  label: 'Business Advisory — Digital Solutions — Marketing and Lead Generation',
  location: 'Greater Toronto Area, Canada',
  lede: site.description,
  cta: 'Book your strategy call', // CTA wording from the approved "3 ways" board
  secondary: 'How we can help',
} as const;

export const intro = {
  num: '01',
  label: 'Introduction',
  headline: ['What we could', 'build', 'together?'],
  lead: site.description,
} as const;

export const founder = {
  num: '02',
  label: 'Why Crevello?',
  headline: ['Why', 'Crevello?'],
  paragraphs: [
    'We built Crevello because we know what it feels like to carry the weight of the business on your own. The ideas, the pressure, the decisions, the uncertainty, and having a bold vision can be ambitiously heavy.',
    'Crevello was created to be the partner, we believe every business owner deserves: someone to think with you, build with you, and help turn your vision into real momentum.',
  ],
  quote: 'You may own the vision, but you should never have to build it alone.',
  names: 'Louie & Eric',
  role: 'The Founders of Crevello',
  image: 'media/img/founders.webp',
  imageAlt:
    'Louie and Eric, the founders of Crevello. The poster reads: We built Crevello so you never have to build alone.',
} as const;

export const expertise = {
  num: '03',
  label: 'Expertise',
  headline: ['How we can', 'help?'],
  tagline: 'Strategy. Systems. Growth.', // approved "3 ways Crevello helps you grow" board
  services: [
    {
      id: 'advisory',
      num: '01',
      title: 'Business Advisory',
      href: '#advisory',
      intro:
        'We help you step back, see what is holding your business back, and decide what to do next. Together, we turn your goals into a clear plan you can act on.',
      image: 'media/img/advisory-01.webp',
      imageAlt: 'Crevello Business Advisory overview: From ambition to a clear way forward.',
    },
    {
      id: 'digital',
      num: '02',
      title: 'Digital Solutions',
      href: '#digital',
      intro:
        'We build the digital tools your business needs, from a stronger website to a smoother customer experience. The goal is to make it easier for people to find you, understand what you offer, and take the next step.',
      image: 'media/img/digital-site.webp',
      imageAlt: 'Team Financials website showcase: digital experience, page by page.',
    },
    {
      id: 'marketing',
      num: '03',
      title: 'Marketing and Lead Generation',
      href: '#marketing',
      intro:
        'We help you get in front of the right people with clear messaging, thoughtful content, and campaigns designed to bring in leads. Then we help you turn that interest into real conversations.',
      image: 'media/img/marketing.webp',
      imageAlt: 'Crevello Marketing and Lead Generation overview: Make your business seen. Turn interest into opportunity.',
    },
  ],
} as const;

export const advisory = {
  num: '01',
  title: ['Business', 'Advisory'],
  sub: 'We identify what your business needs to grow.',
  text: 'This is the front door to Crevello. We meet with the client. Understand the business and it’s pain points, identify where the stronger opportunities may exist, and recommend practical next steps. The objective is to advise before prescribing marketing services.',
  // From the approved Business Advisory board
  pillars: [
    { num: '01', label: 'Audience', title: 'Business owners ready to grow', text: 'A strong vision, with too many competing priorities.' },
    { num: '02', label: 'Process', title: 'Assess. Prioritize. Plan.', text: 'Find the gaps. Identify the best opportunities. Map the next moves.' },
    { num: '03', label: 'Result', title: 'A focused growth strategy', text: 'Clear priorities and practical actions your team can follow.' },
    { num: '04', label: 'Benefits', title: 'Move with confidence', text: 'Better decisions, smarter use of time, real momentum.' },
  ],
  board: {
    image: 'media/img/advisory-01.webp',
    alt: 'Crevello Business Advisory board: From ambition to a clear way forward. Audience, Process, Result, Benefits.',
  },
  document: {
    label: 'Sample Document',
    title: 'Strategic Growth Assessment',
    image: 'media/img/advisory-02.webp',
    alt: 'Sample advisory document prepared by Crevello: Strategic Growth Assessment — A clearer path to growth.',
    notes: [
      { num: '01', title: 'Gap Analysis', text: 'Where the business stands today', y: 42 },
      { num: '02', title: 'Growth Opportunities', text: 'Where the next gains can come from', y: 57 },
      { num: '03', title: 'Recommendation', text: 'A focused plan for the next 90 days', y: 72 },
    ],
  },
} as const;

export const digital = {
  num: '02',
  title: ['Digital', 'Solutions'],
  sub: 'We build the tools your business needs.',
  text: [
    'After Business Advisory, we know where the gaps are. This is the stage where we realign your digital presence with your business goals and build what is needed to close those gaps.',
    'We create a functional website with clear messaging, an easy customer journey, and simple ways for visitors to inquire or book. We can also connect the tools needed to capture and follow up with leads, so your website supports the way your business grows.',
  ],
  project: {
    label: 'Sample Website',
    name: 'teamfinancials.ca',
    href: 'https://teamfinancials.ca/',
    desktop: 'media/img/digital-desktop.webp',
    desktopAlt: 'Desktop screenshot of the teamfinancials.ca home page: Protect the people.',
    mobile: 'media/img/digital-mobile.webp',
    mobileAlt: 'Mobile screenshots of six teamfinancials.ca pages: About, Services, Discovery, Wins, Social and Contact.',
  },
} as const;

export const marketing = {
  num: '03',
  title: ['Marketing &', 'Lead Generation'],
  sub: 'We promote your business and help generate opportunities.',
  text: [
    'Once we have a clear strategy and a website built to support it, we focus on bringing the right people to your business.',
    'Crevello creates marketing that makes your services easier to discover and understand. Through content, campaigns, and lead generation, we turn attention into inquiries and help you follow up with potential clients. The goal is a steady flow of meaningful opportunities for your business.',
    'This is Crevello’s primary ongoing service. it includes social media management, remote and/or on-site content creation, advertising, campaigns and lead generation activity.',
  ],
  categories: ['Social media management', 'Content creation', 'Advertising', 'Campaigns', 'Lead generation'],
  // From the approved Marketing & Lead Generation board
  system: [
    {
      num: '01',
      title: 'Attract',
      text: 'Get in front of the right audience.',
      items: [
        ['Strategy & positioning', 'Audience, message, offer, and channel plan'],
        ['Social media & content', 'Posts, campaigns, photography, and short video'],
        ['Paid advertising', 'Meta and Google campaigns built to reach and convert'],
      ],
    },
    {
      num: '02',
      title: 'Convert',
      text: 'Turn attention into real inquiries.',
      items: [
        ['Landing pages', 'Focused pages with a clear call to action'],
        ['Lead capture & follow up', 'Forms, CRM setup, and timely response'],
        ['Email marketing', 'Nurture interested prospects with useful messages'],
      ],
    },
    {
      num: '03',
      title: 'Optimize',
      text: 'Learn what works and build momentum.',
      items: [
        ['Campaign reporting', 'Track reach, inquiries, and conversion'],
        ['Ongoing optimization', 'Refine creative, targeting, and spend'],
      ],
    },
  ],
  board: {
    image: 'media/img/marketing.webp',
    alt: 'Crevello Marketing and Lead Generation board: Make your business seen. Turn interest into opportunity. Attract, Convert, Optimize.',
  },
  reel: {
    src: 'media/video/reel-02.mp4',
    poster: 'media/img/reel-poster-02.webp',
    alt: 'Short-form campaign video: a person in a hoodie and mask seated outdoors.',
  },
  phone: {
    image: 'media/img/campaign-phone.webp',
    alt: 'Campaign visual for a streetwear brand, shown as a vertical social post.',
  },
} as const;

export const approach = {
  label: 'The Crevello Approach',
  note: 'Business Advisory → Digital Solutions → Marketing and Lead Generation',
  stages: [
    { num: '01', title: 'Business Advisory', text: advisory.sub, image: advisory.board.image, alt: advisory.board.alt },
    { num: '02', title: 'Digital Solutions', text: digital.sub, image: 'media/img/digital-site.webp', alt: expertise.services[1].imageAlt },
    { num: '03', title: 'Marketing and Lead Generation', text: marketing.sub, image: marketing.board.image, alt: marketing.board.alt },
  ],
} as const;

/* ------------------------------------------------------------------ */
/*  SELECTED WORK — original project categories and original assets    */
/* ------------------------------------------------------------------ */

export type WorkMedia = {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  /** layout modifier used by the gallery composition */
  slot: string;
};

export type WorkCategory = {
  id: string;
  num: string;
  title: string;
  meta: string;
  media: WorkMedia[];
};

const reel = (n: number, alt: string): WorkMedia => ({
  type: 'video',
  src: `media/video/reel-0${n}.mp4`,
  poster: `media/img/reel-poster-0${n}.webp`,
  alt,
  slot: 'reel',
});

export const work: { label: string; headline: string[]; categories: WorkCategory[] } = {
  label: 'Selected Work',
  headline: ['Selected', 'Work'],
  categories: [
    {
      id: 'commercial',
      num: '01',
      title: 'Commercial Projects and Ad Campaigns',
      meta: 'Commercial film · Short-form campaigns',
      media: [
        {
          type: 'video',
          src: 'media/video/film-01.mp4',
          poster: 'media/img/film-poster-01.webp',
          alt: 'Commercial film: aerial view of a car driving along a road through a forest.',
          slot: 'film',
        },
        reel(1, 'Campaign video: a person working at a laptop by a window.'),
        reel(2, 'Campaign video: a person in a hoodie and mask seated outdoors.'),
        reel(3, 'Campaign video: a person in a light blue top on a city street.'),
        reel(4, 'Campaign video: food and renovation content for a home renovation brand.'),
        reel(5, 'Campaign video: aerial view of a historic town and church tower.'),
        { type: 'image', src: 'media/img/work-01.webp', alt: 'Infographic: New Century Marketing Trends.', slot: 'still' },
        { type: 'image', src: 'media/img/work-02.webp', alt: 'Campaign portrait of a man in a suit holding a cup.', slot: 'still' },
        { type: 'image', src: 'media/img/work-03.webp', alt: 'Campaign visual: a gold chess king on a dark background.', slot: 'still' },
      ],
    },
    {
      id: 'strategy',
      num: '02',
      title: 'Campaign Strategy',
      meta: 'Sample document',
      media: [
        {
          type: 'image',
          src: 'media/img/campaign-doc.webp',
          alt: 'Campaign strategy sample brief: Wear the everyday well.',
          slot: 'doc',
        },
        {
          type: 'image',
          src: 'media/img/campaign-phone.webp',
          alt: 'Campaign visual for a streetwear brand, shown as a vertical social post.',
          slot: 'phone',
        },
      ],
    },
    {
      id: 'infographics',
      num: '03',
      title: 'Infographics',
      meta: '10 graphics',
      media: [
        { type: 'image', src: 'media/img/info-01.webp', alt: 'Infographic: Meta leads enter the AI era.', slot: 'info' },
        { type: 'image', src: 'media/img/info-02.webp', alt: 'Infographic: Meta leads enter the AI era, alternate layout.', slot: 'info' },
        { type: 'image', src: 'media/img/info-03.webp', alt: 'Infographic: Your brand isn’t invisible. It’s just positioned wrong.', slot: 'info' },
        { type: 'image', src: 'media/img/info-04.webp', alt: 'Infographic: Lost in the crowd.', slot: 'info' },
        { type: 'image', src: 'media/img/info-05.webp', alt: 'Infographic: The cost of being unclear.', slot: 'info' },
        { type: 'image', src: 'media/img/info-06.webp', alt: 'Infographic: The turning point.', slot: 'info' },
        { type: 'image', src: 'media/img/info-07.webp', alt: 'Infographic: The sharper promise.', slot: 'info' },
        { type: 'image', src: 'media/img/info-08.webp', alt: 'Infographic: One story. Everywhere.', slot: 'info' },
        { type: 'image', src: 'media/img/info-09.webp', alt: 'Infographic: The result spoke for itself.', slot: 'info' },
        { type: 'image', src: 'media/img/info-10.webp', alt: 'Infographic: Don’t just market. Position to lead.', slot: 'info' },
      ],
    },
    {
      id: 'photography',
      num: '04',
      title: 'Photography',
      meta: '6 photographs',
      media: [
        { type: 'image', src: 'media/img/photo-01.webp', alt: 'Portrait of a young man by the sea.', slot: 'p1' },
        { type: 'image', src: 'media/img/photo-04.webp', alt: 'Portrait of a man in a black t-shirt against a stone column.', slot: 'p4' },
        { type: 'image', src: 'media/img/photo-02.webp', alt: 'Two men wearing sunglasses, photographed from a low angle.', slot: 'p2' },
        { type: 'image', src: 'media/img/photo-05.webp', alt: 'Two men standing together outdoors.', slot: 'p5' },
        { type: 'image', src: 'media/img/photo-06.webp', alt: 'Close-up of a wristwatch with a blue dial.', slot: 'p6' },
        { type: 'image', src: 'media/img/photo-03.webp', alt: 'Two men seated on a stone bench.', slot: 'p3' },
      ],
    },
  ],
};

export const kinetic = {
  // Approved tagline from the Marketing & Lead Generation board
  trackOne: ['Strategy', 'Visibility', 'Leads', 'Growth'],
  // Approved line from the "3 ways Crevello helps you grow" board
  trackTwo: ['Strategy.', 'Systems.', 'Growth.'],
  center: 'Bring your vision, we’ll help you move it forward to become a reality.',
} as const;

export const contact = {
  label: 'Contact',
  headline: ['Let’s build', 'what’s next.'],
  lead: 'Bring your vision, we’ll help you move it forward to become a reality.',
} as const;

export const footer = {
  navigation: [
    { label: 'The Advantage', href: '#top' },
    { label: 'Why Crevello', href: '#why' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Selected Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    { label: 'Business Advisory', href: '#advisory' },
    { label: 'Digital Solutions', href: '#digital' },
    { label: 'Marketing and Lead Generation', href: '#marketing' },
  ],
} as const;
