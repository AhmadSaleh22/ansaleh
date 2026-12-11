/**
 * Product case studies with an interactive viewer. Each entry matches a file in src/content/work/
 * by slug; the Markdown holds the writing, this file holds the screens, slides and facts.
 *
 * Images live in public/work/<slug>/. Their sizes and top colour (for the phone's status bar)
 * come from showcase-media.json, which the asset script writes next to this file.
 */

export type Lang = 'en' | 'ar'
export type Theme = 'light' | 'dark'
export type Shot = { src: string; lang?: Lang; theme?: Theme }

/** page: one tall capture you scroll inside the frame. app: one phone screen. scrub: frames you scrub through. */
export type View = { kind: 'page'; shots: Shot[] } | { kind: 'app'; shots: Shot[] } | { kind: 'scrub'; frames: string[] }

export type Screen = {
  id: string
  label: string
  /** Groups tabs, for example Member and Host. */
  group?: string
  /** Path shown in the browser's address bar. */
  path?: string
  desktop?: View
  mobile?: View
  /** One line under the viewer. */
  note?: string
}

export type Showcase = {
  slug: string
  name: string
  kind: string
  category: 'product' | 'website'
  year: string
  role: string
  team?: string
  stack: string[]
  live?: { href: string; label: string }
  status?: string
  /** Shown in the address bar. */
  domain: string
  summary: string
  figures: { value: string; label: string }[]
  screens: Screen[]
  slides: { src: string; alt: string }[]
  cover: string
}

const pages = (slug: string, prefix: 'd' | 'm', name: string, langs?: Lang[]): View => ({
  kind: 'page',
  shots: langs ? langs.map((lang) => ({ src: `/work/${slug}/${prefix}-${name}-${lang}.webp`, lang })) : [{ src: `/work/${slug}/${prefix}-${name}.webp` }],
})

const app = (name: string, variants: `${Lang}-${Theme}`[]): View => ({
  kind: 'app',
  shots: variants.map((v) => {
    const [lang, theme] = v.split('-') as [Lang, Theme]
    return { src: `/work/rofqa/app-${name}-${lang}-${theme}.webp`, lang, theme }
  }),
})

const slides = (slug: string, alts: string[]) => alts.map((alt, i) => ({ src: `/work/${slug}/slide-${String(i + 1).padStart(2, '0')}.webp`, alt }))

const frames = (slug: string, prefix: string, n: number) => Array.from({ length: n }, (_, i) => `/work/${slug}/${prefix}-${String(i).padStart(2, '0')}.webp`)

export const showcases: Showcase[] = [
  {
    slug: 'trendow',
    name: 'TRENDOW',
    kind: 'Restaurant operating system',
    category: 'product',
    year: '2026',
    role: 'Founder and tech lead',
    team: 'Team of 3',
    stack: ['Next.js', 'TypeScript', 'TanStack Query', 'React Hook Form', 'Zod', 'NestJS', 'Prisma', 'PostgreSQL', 'Vitest'],
    live: { href: 'https://ros-frontend-phi.vercel.app', label: 'Product site' },
    status: 'In progress',
    domain: 'ros-frontend-phi.vercel.app',
    summary: 'Sales, kitchen, stock, costing, cash and tax as one system, Arabic first, built to keep selling offline.',
    figures: [
      { value: '212', label: 'functional requirements, each traceable' },
      { value: '102', label: 'pages: console, terminals, sign-in and site' },
      { value: '147', label: 'data models behind the API' },
      { value: '379', label: 'test files across app and API' },
    ],
    screens: [
      { id: 'home', label: 'Home', path: '/', desktop: pages('trendow', 'd', 'home', ['en', 'ar']), mobile: pages('trendow', 'm', 'home', ['en', 'ar']), note: 'One sale and its nine effects, the food-cost calculator, then the four things the product will not compromise on.' },
      { id: 'modules', label: 'Modules', path: '/modules', desktop: pages('trendow', 'd', 'modules', ['en', 'ar']), mobile: pages('trendow', 'm', 'modules', ['en', 'ar']), note: 'Seventeen module codes, each with what it owns and where its cost is incurred.' },
      { id: 'flows', label: 'Flows', path: '/flows', desktop: pages('trendow', 'd', 'flows', ['en', 'ar']), mobile: pages('trendow', 'm', 'flows', ['en', 'ar']), note: 'Six use cases written step by step, with actor, trigger, main flow and alternates.' },
      { id: 'platform', label: 'Platform', path: '/platform', desktop: pages('trendow', 'd', 'platform', ['en', 'ar']), mobile: pages('trendow', 'm', 'platform', ['en', 'ar']), note: 'Offline operation, country packs, the audit chain and integrations, each stated as a number.' },
      { id: 'pricing', label: 'Pricing', path: '/pricing', desktop: pages('trendow', 'd', 'pricing', ['en', 'ar']), mobile: pages('trendow', 'm', 'pricing', ['en', 'ar']), note: 'Three tiers per branch, and what changes between them.' },
    ],
    slides: slides('trendow', [
      'Cover: one sale, nine effects, with the product site in a browser and in Arabic on a phone',
      'Every sale touches the whole business: the receipt and its nine effects',
      'A calculator instead of a claim: margin lost to food-cost drift',
      'Seventeen modules and six flows',
      'Guarantees written as numbers: offline, audit and integrations',
      'Authored right to left: the home page in Arabic and English',
      'The specification is part of the product: architecture and quality pages',
      'The same story on the phone',
      'Engineering: one transaction, many effects',
    ]),
    cover: '/work/trendow/cover.jpg',
  },
  {
    slug: 'rofqa',
    name: 'Rofqa',
    kind: 'Mobile app',
    category: 'product',
    year: '2026',
    role: 'Product design and full-stack development',
    team: 'For a client in Qatar',
    stack: ['React Native', 'Expo', 'TypeScript', 'TanStack Query', 'Zustand', 'NestJS', 'Prisma', 'PostgreSQL', 'Cloud Run', 'Cloud SQL'],
    status: 'Pre-release',
    domain: 'Rofqa',
    summary: 'Group outings in Qatar, from finding one tonight to checking in at the meeting point. iOS and Android, Arabic and English.',
    figures: [
      { value: '120+', label: 'screens, member and host' },
      { value: '2', label: 'languages, Arabic laid out right to left' },
      { value: '125', label: 'typed API contract methods' },
      { value: '240+', label: 'automated tests' },
    ],
    screens: [
      { id: 'home', label: 'Home', group: 'Member', mobile: app('home', ['en-dark', 'en-light', 'ar-dark', 'ar-light']), note: 'A featured carousel, then outings for today or this weekend.' },
      { id: 'explore', label: 'Explore', group: 'Member', mobile: app('explore', ['en-dark', 'en-light', 'ar-dark']), note: 'Now, Tonight and This weekend. Each card shows when it starts, how far it is, the seats left and the host.' },
      { id: 'map', label: 'Map', group: 'Member', mobile: app('explore-map', ['en-dark']), note: 'The same results on a map, with seats left on every pin.' },
      { id: 'outing', label: 'Outing', group: 'Member', mobile: app('outing', ['en-dark', 'en-light', 'ar-dark']), note: 'The place, the date and price, the host’s rating and show-up rate, and the meeting point, with the booking button always in reach.' },
      { id: 'going', label: 'Who’s going', group: 'Member', mobile: app('going', ['en-dark', 'en-light', 'ar-dark', 'ar-light']), note: 'A ring of seats shows who booked and what’s left, with the group’s show-up rate and how many are verified.' },
      { id: 'chat', label: 'Chat', group: 'Member', mobile: app('chat', ['en-dark', 'en-light', 'ar-dark']), note: 'A chat for every outing, with polls. Numbers stay hidden, and the chat locks two days after.' },
      { id: 'day', label: 'On the day', group: 'Member', mobile: app('day', ['en-dark', 'en-light']), note: 'A countdown, “I’m here”, who has arrived, and a Help button that shares location with the host and an emergency contact.' },
      { id: 'checkout', label: 'Checkout', group: 'Member', mobile: app('checkout', ['en-dark', 'en-light']), note: 'Apple Pay or a card, with the cancellation terms before paying.' },
      { id: 'profile', label: 'Profile', group: 'Member', mobile: app('profile', ['en-dark', 'en-light', 'ar-dark']), note: 'Verification, profile progress, badges and the member’s own show-up rate.' },
      { id: 'welcome', label: 'Welcome', group: 'Getting started', mobile: app('welcome', ['en-dark']), note: 'Start, sign in, or browse without an account first.' },
      { id: 'interests', label: 'Interests', group: 'Getting started', mobile: app('interests', ['en-dark']), note: 'Picking three or more interests shapes the outings the app suggests.' },
      { id: 'new', label: 'New outing', group: 'Host', mobile: app('new-type', ['en-dark']), note: 'Hosts create an outing in six steps, starting with its type.' },
      { id: 'checkin', label: 'Check-in', group: 'Host', mobile: app('checkin', ['en-dark']), note: 'The host marks who came. Deposits go back to everyone who came, and show-up rates update.' },
      { id: 'earnings', label: 'Earnings', group: 'Host', mobile: app('earnings', ['en-dark']), note: 'Payouts by outing, paid after the outing based on recorded attendance.' },
    ],
    slides: slides('rofqa', [
      'Cover: group outings, from the first tap to the meeting point',
      'Discover: something to do now, tonight or this weekend',
      'Trust: know who you are going with before you book',
      'Book and meet: from booking to “I’m here” in one place',
      'Tools for venues and hosts who run the outings',
      'Arabic first, mirrored all the way through',
      'Night first, with a full light theme',
      'Sign in with a number, then tell it what you like',
      'One set of design tokens for two themes and two languages',
      'Engineering: app, API, database and dashboard',
    ]),
    cover: '/work/rofqa/cover.jpg',
  },
  {
    slug: 'off-brands',
    name: 'Off Brands',
    kind: 'E-commerce',
    category: 'product',
    year: '2026',
    role: 'Product design and full-stack development',
    stack: ['Next.js', 'TypeScript', 'Zustand', 'NestJS', 'Prisma', 'PostgreSQL', 'Google Cloud Storage', 'Resend'],
    live: { href: 'https://offbrands.net', label: 'offbrands.net' },
    domain: 'offbrands.net',
    summary: 'Branded fashion for women, men and kids: about 6,000 products in three languages, synced from a wholesale supplier.',
    figures: [
      { value: '~6,000', label: 'products, synced from a supplier' },
      { value: '3', label: 'languages: English, Arabic, Swedish' },
      { value: '15', label: 'API modules' },
      { value: '23', label: 'data models' },
    ],
    screens: [
      { id: 'home', label: 'Home', path: '/', desktop: pages('off-brands', 'd', 'home'), mobile: pages('off-brands', 'm', 'home'), note: 'Campaign heroes, iconic brands, shop by category, new arrivals and the edits.' },
      { id: 'women', label: 'Women', path: '/women', desktop: pages('off-brands', 'd', 'women'), mobile: pages('off-brands', 'm', 'women'), note: 'Each collection opens like an editorial, then narrows to categories and products.' },
      { id: 'catalog', label: 'Catalog', path: '/products', desktop: pages('off-brands', 'd', 'products'), mobile: pages('off-brands', 'm', 'products'), note: 'Filter, search inside the collection, a live count and stock badges on the cards.' },
      { id: 'product', label: 'Product', path: '/products/vila-clothes-women-cardigan-36216', desktop: pages('off-brands', 'd', 'product'), mobile: pages('off-brands', 'm', 'product'), note: 'Gallery, colour and size, delivery terms under the button, and the same house below.' },
      { id: 'brands', label: 'Brands', path: '/brands', desktop: pages('off-brands', 'd', 'brands'), mobile: pages('off-brands', 'm', 'brands'), note: 'An A to Z directory of every brand in the catalog, with search.' },
      { id: 'help', label: 'Help', path: '/help', desktop: pages('off-brands', 'd', 'help'), mobile: pages('off-brands', 'm', 'help'), note: 'Track order, returns, sizing and contact, then the questions people ask most.' },
    ],
    slides: slides('off-brands', [
      'Cover: a fashion store that reads like a magazine',
      'Every collection opens like an editorial',
      'The catalog: six thousand pieces, one calm grid',
      'The product page: everything needed to say yes, above the fold',
      'A directory for every brand in the catalog',
      'Built for the thumb',
      'The answers before the questions',
      'Engineering: from a supplier feed to a product page',
    ]),
    cover: '/work/off-brands/cover.jpg',
  },
  {
    slug: 'mazaj',
    name: 'Mazaj',
    kind: 'Website and admin',
    category: 'website',
    year: '2026',
    role: 'Product design and full-stack development',
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Supabase', 'Cloudflare Workers', 'Capacitor', 'Paymob'],
    live: { href: 'https://bah.eg/en', label: 'bah.eg' },
    domain: 'bah.eg',
    summary: 'A bilingual home for a Cairo café chain, with the admin, table ordering and tracking behind it.',
    figures: [
      { value: '3', label: 'Cairo branches' },
      { value: '14', label: 'menu chapters' },
      { value: '54', label: 'screens, 40 of them in the admin' },
      { value: '2', label: 'languages on every public page' },
    ],
    screens: [
      { id: 'home', label: 'Home', path: '/en', desktop: pages('mazaj', 'd', 'home', ['en', 'ar']), mobile: pages('mazaj', 'm', 'home', ['en', 'ar']), note: 'The mood, the three branches with directions, spices and nuts, and the group’s line.' },
      { id: 'menu', label: 'Menu', path: '/en/menu', desktop: pages('mazaj', 'd', 'menu', ['en', 'ar']), mobile: pages('mazaj', 'm', 'menu', ['en', 'ar']), note: 'Fourteen chapters, each opening on a signature drink with Call and WhatsApp.' },
      { id: 'about', label: 'About', path: '/en/about', desktop: pages('mazaj', 'd', 'about', ['en', 'ar']), mobile: pages('mazaj', 'm', 'about', ['en', 'ar']), note: 'The group in six figures, its milestones since 1972, and its goals for 2030.' },
      { id: 'brands', label: 'Brands', path: '/en/brands', desktop: pages('mazaj', 'd', 'brands', ['en', 'ar']), mobile: pages('mazaj', 'm', 'brands', ['en', 'ar']), note: 'Badri & Hania, Mazaj and Tiago, then the group’s food and retail brands.' },
    ],
    slides: slides('mazaj', [
      'Cover: a bilingual home for a Cairo café chain',
      'The menu, built for ordering by phone',
      'Two languages, each laid out for how it reads',
      'Three branches, one tap to call or find them',
      'The whole site, sized for one hand',
      'The brand story, milestones and sister brands',
      'One visual language, top to bottom',
      'Engineering: what runs behind the menu',
    ]),
    cover: '/work/mazaj/cover.jpg',
  },
  {
    slug: 'rebel-mind-zone',
    name: 'Rebel Mind Zone',
    kind: 'Agency website',
    category: 'website',
    year: '2026',
    role: 'Design and front-end development',
    stack: ['Next.js', 'React', 'Vercel', 'Scroll-driven motion'],
    live: { href: 'https://www.rmz.solutions', label: 'rmz.solutions' },
    domain: 'rmz.solutions',
    summary: 'A creative house’s site where the showreel is a corridor you walk by scrolling.',
    figures: [
      { value: '7', label: 'services, each a camera focal length' },
      { value: '6', label: 'featured projects' },
      { value: '17', label: 'team profiles' },
      { value: '4', label: 'work categories' },
    ],
    screens: [
      { id: 'home', label: 'Home', path: '/', desktop: { kind: 'scrub', frames: frames('rebel-mind-zone', 'scrub-d', 40) }, mobile: { kind: 'scrub', frames: frames('rebel-mind-zone', 'scrub-m', 39) }, note: 'Drag the slider to scroll: the corridor, the six brand pillars, the lens dial, the team and the selected work.' },
      { id: 'work', label: 'Work', path: '/work', desktop: pages('rebel-mind-zone', 'd', 'work'), mobile: pages('rebel-mind-zone', 'm', 'work'), note: 'Every project, grouped into branding, campaigns, digital, and content and production.' },
      { id: 'elira', label: 'Elira', path: '/work/elira', desktop: pages('rebel-mind-zone', 'd', 'elira'), mobile: pages('rebel-mind-zone', 'm', 'elira'), note: 'A brand identity case: logo concept, grid, colours, incorrect usage and campaign.' },
      { id: 'bolder', label: 'Bolder Coffee', path: '/work/bolder-coffee', desktop: pages('rebel-mind-zone', 'd', 'bolder-coffee'), mobile: pages('rebel-mind-zone', 'm', 'bolder-coffee'), note: 'A campaign case: the brief in the client’s words, what the studio did, then the execution.' },
    ],
    slides: slides('rebel-mind-zone', [
      'Cover: a site for a studio that refuses to blend in',
      'Scroll to walk the corridor',
      'The brand, one idea at a time',
      'Seven ways of looking: services as focal lengths',
      'All work, by discipline',
      'A page for every project',
      'The people and the work',
      'From good company to a brief, and how it is built',
    ]),
    cover: '/work/rebel-mind-zone/cover.jpg',
  },
]

export const showcaseBySlug = Object.fromEntries(showcases.map((s) => [s.slug, s])) as Record<string, Showcase>
