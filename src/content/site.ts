export const site = {
  name: 'Ahmad Saleh',
  title: 'Senior Software Engineer',
  place: 'Cairo',
  /**
   * Kept in two parts and shown as "name (at) domain", so bots that scan pages and code for
   * addresses don't find it. emailAddress() joins it when someone clicks.
   */
  email: { user: 'dev.ahmadsaleh', domain: 'gmail.com' },
  github: 'https://github.com/AhmadSaleh22',
  linkedin: 'https://www.linkedin.com/in/ahmadnsaleh',
  /** PDF in public/. Replace the file to update the CV everywhere. */
  cv: '/Ahmad-Saleh-CV.pdf',
  /** Cal.com (or any booking) link. Leave empty to hide every "Book a call" button. */
  booking: 'https://cal.com/ansaleh/intro-call',
  /** GoatCounter code, e.g. 'ansaleh' for ansaleh.goatcounter.com. Leave empty to turn analytics off. */
  goatcounter: 'ahmadsaleh',
  /** Shown in the bar that appears after scrolling. */
  availability: 'Open to full-time roles and consulting',
  /** The at-a-glance line under the intro. The item equal to `place` gets Cairo's live UTC offset added, e.g. "Cairo (UTC+2)". */
  glance: ['5+ years', 'React, TypeScript, Node.js, Python', 'Product and UI/UX design', 'AWS & GCP', 'Cairo', 'Remote or relocation'],
  bio: {
    short:
      'I’ve spent 5+ years building and running cloud-based systems for payroll, finance, healthcare and SaaS. Most of my work starts away from the keyboard: I interview the people who will use the software and watch how they work, then build what they need.',
    long: [
      'I work across the stack: React, Next.js and Angular on the front, with Three.js for 3D; Node.js, NestJS and Python behind them; PostgreSQL, MongoDB and Neo4j for data; AWS and GCP in production. Before I build, I talk to the people who will use the software, from plant operators to finance teams and doctors. I design products too: for Rifqa, a group-outings app in Qatar, I designed the brand, the design system and every screen in Arabic and English, then built it.',
      'At Easy-Sales AI I learned the lesson that shaped how I work. The product had plenty of active users and very few buyers. Talking to them showed the problem was pricing, timing and low purchase intent. Fixing the purchase journey added $300K in two months.',
      'Since then I’ve joined products early and stayed through release: a payroll ERP paying 1,400 employees across 5 companies at Eddekhar, where I led a team of 5; event-driven job matching on GCP Pub/Sub and Cloud Run at G-Gateway; a MedTech publishing platform at Marham Care; and production planning at Syntax, where I modeled the machines and built a real-time 3D view of each plant floor.',
      'I studied Computer Systems Engineering at Al-Azhar University. While still a student I co-wrote a deep-learning paper on brain tumour classification (IEEE iCareTech 2020) that has since passed 300 citations.',
      'I’ve worked remotely my whole career, first from Palestine and now from Cairo, where I live, with teams in Saudi Arabia, Canada and elsewhere. I’m open to remote roles and to relocating.',
    ],
  },
}

/** The address as the page shows it. */
export const emailShown = `${site.email.user} (at) ${site.email.domain}`

/** The real address, built only when it is needed. */
export const emailAddress = () => [site.email.user, site.email.domain].join('@')
