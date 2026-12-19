/**
 * Everything the portfolio says, as data (task #3). The page (`PortfolioPage.vue`) only lays it out, so changing the
 * words never touches the layout — and `content.test.ts` can check every link and keep personal details out.
 * Sources: the owner's resume and the 2019 portfolio (the archived, private `portfolio-2019` repo).
 */
import backpackShot from './assets/2019/backpack.webp'
import battleshipShot from './assets/2019/battleship.webp'
import loveLetterShot from './assets/2019/love-letter.webp'
import satelliteShot from './assets/2019/satellite.webp'
import lanternCoveShot from './assets/lantern-cove.webp'
import launchLabShot from './assets/launch-lab.webp'
import profilePhoto from './assets/profile.webp'

/** The icons `LinkIcon.vue` can draw. */
export const ICON_NAMES = [
  'github',
  'linkedin',
  'mail',
  'play',
  'open',
  'copy',
  'check',
  'file',
] as const
export type IconName = (typeof ICON_NAMES)[number]

export interface Link {
  /** What the link does, e.g. "Code" — the page adds the project's name for screen readers. */
  label: string
  href: string
  /** Shown before the label (decorative; hidden from screen readers). */
  icon: IconName
}

export interface Project {
  title: string
  description: string
  stack: string[]
  links: Link[]
  /** A highlighted line under the description: an invitation, or why the project is here. */
  challenge?: string
  /** A screenshot of the app (imported, so Vite hashes it) — always with `imageAlt`. */
  image?: string
  imageAlt?: string
}

export interface Job {
  role: string
  company: string
  dates: string
  points: string[]
}

export const PROFILE = {
  name: 'Michael Beamish',
  greeting: "Hi, I'm Mike.",
  role: 'Frontend Software Engineer · Vue.js, JavaScript, and TypeScript',
  photo: profilePhoto,
  photoAlt: 'Mike Beamish smiling outdoors, with pine trees and mountains behind him',
  about: [
    "I build web apps that people enjoy using. I've been writing production Vue.js since 2019, mostly for " +
      "MicrochipDirect, Microchip Technology's online store. There I helped move the entire frontend from legacy " +
      '.NET to Vue, and I built its product comparison tool.',
    "In 2022 I stepped away from software to raise my kids. Now I'm back. My first projects since returning are this " +
      'site, The Ink Tank (the tide pool you can see behind this page), and Lantern Cove (a campground booking demo ' +
      'with its own API and database). I built them with Vue 3, strict TypeScript, Vitest, and a pull-request ' +
      'workflow with CI, using Claude Code as my pair programmer.',
    "I'm open to frontend and full-stack roles, and I'm happy to work remotely or relocate.",
  ],
}

/**
 * The project the page is built around — it's the world behind the screen. Shown as "The Ink Tank"; the project and
 * its repo are still called Creature World.
 */
export const FEATURED: Project = {
  title: 'The Ink Tank',
  description:
    "A tiny tide pool that lives in your browser. It's full of furry, octopus-like creatures, each with its own " +
    'personality: curious, shy, friendly, or grumpy. They notice your cursor and react in their own way. You can ' +
    "boop them, feed them shrimp, toss in toys, and dress them up. It's also the world living behind this page.",
  challenge: "Challenge: cheer up the grumpy one. (Hint: they don't like being shaken.)",
  stack: ['Vue 3', 'TypeScript', 'Canvas 2D', 'Web Audio', 'Vitest', 'GitHub Actions'],
  links: [
    {
      label: 'Open full screen',
      href: 'https://michaelbeamish.github.io/creature-world/',
      icon: 'open',
    },
    { label: 'Code', href: 'https://github.com/MichaelBeamish/creature-world', icon: 'github' },
  ],
}

/** Projects since returning, shown as full-width cards under the featured one. */
export const RECENT_PROJECTS: Project[] = [
  {
    title: 'Lantern Cove',
    description:
      'A demo I built to show campground owners what a modern website with built-in booking could do for them. ' +
      'Guests search by date and camper length, pick their site on an interactive map, and can book several sites ' +
      "at once. Owners see who's arriving and leaving today, every stay on a calendar, and searchable lists of " +
      'reservations and guests. They can check people in or cancel a booking, even from a phone. The campground is ' +
      "made up, but the demo doubles as a template: a real campground's map, sites, rates, and colors can be " +
      'swapped in.',
    challenge:
      'Try both sides: book a site as a guest, then switch to "What you see" and find your booking as the owner.',
    stack: [
      'Vue 3',
      'TypeScript',
      'Tailwind CSS',
      'Hono',
      'Cloudflare Workers',
      'PostgreSQL',
      'Vitest',
    ],
    links: [
      {
        label: 'Open the demo',
        href: 'https://lantern-cove.mikebeamish.workers.dev',
        icon: 'open',
      },
      {
        label: 'Code',
        href: 'https://github.com/MichaelBeamish/campground-showcase',
        icon: 'github',
      },
    ],
    image: lanternCoveShot,
    imageAlt:
      'An illustrated lake at sunset, with a tent on the shore and a lit lantern beside a wooden dock',
  },
  {
    title: 'Launch Lab: an experiment in building with AI',
    description:
      "I've wanted to build this since I was 13: a Halo: Combat Evolved map where you climb floating islands by " +
      'launching yourself with piles of grenades. The idea and the design are mine, but the code is not. I directed ' +
      'Claude Code, which did nearly all of the building. That meant giving it very specific directions, ' +
      'playtesting the results, and deciding what to change, keep, or cut. ' +
      "I'd never modded Halo before, and learning the tools alone would have taken me weeks. This way, it took " +
      'about two days. (An unofficial, non-commercial fan project, not affiliated with Microsoft.)',
    challenge:
      "Why it's here: it shows how I work with AI. I turned a rough idea into a clear plan, worked in small steps, " +
      'tested each result in the game, and cut features to get it finished, all in a field that was new to me.',
    stack: ['Claude Code', 'Halo: CE Mod Tools', 'HaloScript', 'Blender', 'PowerShell'],
    links: [
      { label: 'Watch the demo (1:10)', href: 'https://youtu.be/rS6AHDcpo3o', icon: 'play' },
      {
        label: 'Play it on Steam',
        href: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3859245319',
        icon: 'open',
      },
      { label: 'Code', href: 'https://github.com/MichaelBeamish/launch-lab', icon: 'github' },
    ],
    image: launchLabShot,
    imageAlt:
      'Floating islands with trees under a starry sky, seen from the ground beside a Warthog, with a pistol in hand',
  },
]

export const EARLY_PROJECTS_INTRO =
  'I built these as a student at Galvanize, before my first software job and long before AI pair programmers. ' +
  "They're rough around the edges, but I'm still proud of them."

/**
 * The 2018–19 Galvanize projects (from the 2019 portfolio). Their old live demos no longer run, so each links to the
 * owner's 2019 demo video (unlisted on YouTube) and the code. Screenshots are the videos' thumbnails (a friend's name
 * blurred on Love Letter's).
 */
export const EARLY_PROJECTS: Project[] = [
  {
    title: 'Love Letter',
    description:
      'My favorite. During breaks at Galvanize we played the card game Love Letter, so I built an online ' +
      'version we could all play.',
    stack: ['React', 'Redux', 'Firebase'],
    links: [
      { label: 'Watch the demo (4:37)', href: 'https://youtu.be/pt1HOM-q53g', icon: 'play' },
      {
        label: 'Code',
        href: 'https://github.com/MichaelBeamish/react-love-letter',
        icon: 'github',
      },
    ],
    image: loveLetterShot,
    imageAlt:
      "Love Letter's Host Private Game screen: a game name, the current players and a list to invite friends",
  },
  {
    title: 'Battleship',
    description:
      'My third-quarter project at Galvanize: the classic board game, rebuilt for two players online.',
    stack: ['React', 'Redux', 'Firebase', 'Materialize'],
    links: [
      { label: 'Watch the demo (5:08)', href: 'https://youtu.be/XMg4Y0VVmyI', icon: 'play' },
      { label: 'Code', href: 'https://github.com/MichaelBeamish/react-battleship', icon: 'github' },
    ],
    image: battleshipShot,
    imageAlt:
      "Battleship's Set Up Your Board screen: a grid with ships being placed and the ships left to place",
  },
  {
    title: 'Backpack App',
    description:
      "Our second-quarter group project, an app that keeps track of who's bringing what on a camping trip.",
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Bootstrap'],
    links: [
      { label: 'Watch the demo (6:32)', href: 'https://youtu.be/ZEuZAw5rHDY', icon: 'play' },
      { label: 'Code', href: 'https://github.com/MichaelBeamish/Backpack-project', icon: 'github' },
    ],
    image: backpackShot,
    imageAlt:
      'The Backpack app: a camping checklist (clothes, food, headlamp, sleeping bag) over a mountain lake photo',
  },
  {
    title: 'Satellite Tracker',
    description:
      'My first project at Galvanize. It shows where satellites are right now on a world map, using data from ' +
      'several public APIs.',
    stack: ['Node.js', 'Axios', 'Bootstrap'],
    links: [
      { label: 'Watch the demo (3:31)', href: 'https://youtu.be/HotoO9cmhHY', icon: 'play' },
      { label: 'Code', href: 'https://github.com/MichaelBeamish/q1-project', icon: 'github' },
    ],
    image: satelliteShot,
    imageAlt:
      'Satellite Tracker: buttons for the ISS and other satellites above a world map showing where one is now',
  },
]

export const EXPERIENCE: Job[] = [
  {
    role: 'Software Engineer',
    company: 'DocuPet (remote)',
    dates: 'Aug 2021 – Apr 2022',
    points: [
      'Built and maintained Vue.js single-page apps that used real-time data streams and REST and GraphQL APIs, ' +
        'working closely with the backend engineers.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Microchip Technology (MicrochipDirect)',
    dates: 'Nov 2019 – Aug 2021',
    points: [
      'Helped migrate the entire storefront from legacy .NET to Vue.js, including product pages, faceted search ' +
        'filters, and site navigation.',
      'Built the core of an interactive product comparison tool with side-by-side specs, highlighted matching ' +
        'specs, a differences-only view, and add-to-cart.',
      "Defined the tool's API contracts with a distributed backend team, then integrated them.",
      'Became the main frontend point of contact, training a junior developer and reviewing frontend code before ' +
        'each release. Fully remote for the last 18 months.',
    ],
  },
  {
    role: 'Associate Engineer',
    company: 'Microchip Technology (MicrochipDirect)',
    dates: 'Mar 2019 – Nov 2019',
    points: [
      'Converted legacy .NET features to Vue.js, added inline form validation, and fixed storefront bugs.',
    ],
  },
]

export const EDUCATION = [
  'Web Development Immersive, Galvanize (2019)',
  'Full-Stack Web Development, Tech Talent South (2018)',
]

/** Shown on the page (with a Copy button) — not everyone has a mail app set up for `mailto:` links. */
export const EMAIL = 'michaelbeamish89@gmail.com'

/**
 * The owner's résumé — a phone-free public copy in `public/resume.pdf` (served as-is at a fixed address). The private
 * copy with the phone number stays in `docs/` (git-ignored). Read any new version in full before replacing it.
 */
export const RESUME: Link = { label: 'Résumé (PDF)', href: '/resume.pdf', icon: 'file' }

/** This site's own code, linked from the footer. */
export const SITE_SOURCE: Link = {
  label: 'Source on GitHub',
  href: 'https://github.com/MichaelBeamish/MichaelBeamish.github.io',
  icon: 'github',
}

/** The other ways to reach the owner (email has its own row, see `EMAIL`). */
export const CONTACT: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-beamish/', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/MichaelBeamish', icon: 'github' },
]
