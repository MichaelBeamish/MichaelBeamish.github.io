import { describe, expect, it } from 'vitest'
import indexHtml from '../index.html?raw'
import * as content from './content'
import {
  CONTACT,
  EARLY_PROJECTS,
  EMAIL,
  FEATURED,
  ICON_NAMES,
  PROFILE,
  RECENT_PROJECTS,
  RESUME,
  SITE_SOURCE,
} from './content'

const projects = [FEATURED, ...RECENT_PROJECTS, ...EARLY_PROJECTS]
const allLinks = [...projects.flatMap((p) => p.links), ...CONTACT, RESUME, SITE_SOURCE]

describe('portfolio content', () => {
  it('gives every project a title, a description, its stack and at least one link', () => {
    for (const p of projects) {
      expect(p.title, JSON.stringify(p)).not.toBe('')
      expect(p.description.length, p.title).toBeGreaterThan(20)
      expect(p.stack.length, p.title).toBeGreaterThan(0)
      expect(p.links.length, p.title).toBeGreaterThan(0)
    }
  })

  it('gives every link an icon the page can draw', () => {
    for (const link of allLinks) expect(ICON_NAMES, link.label).toContain(link.icon)
  })

  it('shows a plausible email address', () => {
    expect(EMAIL).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/)
  })

  it('only links to https://, mailto: or this site (/...)', () => {
    for (const link of allLinks) {
      expect(link.href, link.label).toMatch(/^(https:\/\/|mailto:|\/[^/])/)
    }
  })

  // Link previews: the image must be an absolute URL on this site, pointing at a real file in public/.
  it('points the link-preview image (og:image) at a file that exists in public/', () => {
    const image = /<meta property="og:image" content="([^"]+)"/.exec(indexHtml)?.[1] ?? ''
    expect(image).toMatch(/^https:\/\/michaelbeamish\.github\.io\//)
    const path = image.replace('https://michaelbeamish.github.io', '/public')
    expect(Object.keys(import.meta.glob('/public/**/*'))).toContain(path)
  })

  // Site-relative links (e.g. /resume.pdf) are files in public/, which Vite serves as-is: they must exist.
  it('points every site-relative link at a file that exists in public/', () => {
    const publicFiles = Object.keys(import.meta.glob('/public/**/*'))
    for (const link of allLinks.filter((l) => l.href.startsWith('/'))) {
      expect(publicFiles, link.label).toContain('/public' + link.href)
    }
  })

  it('gives every project screenshot alt text', () => {
    for (const p of projects.filter((p) => p.image)) {
      expect(p.imageAlt?.length ?? 0, p.title).toBeGreaterThan(10)
    }
    expect([...RECENT_PROJECTS, ...EARLY_PROJECTS].every((p) => p.image)).toBe(true)
  })

  it('has a photo with alt text', () => {
    expect(PROFILE.photo).toBeTruthy()
    expect(PROFILE.photoAlt.length).toBeGreaterThan(10)
  })

  // The owner's rule: no phone number on the public site.
  it('contains no phone number', () => {
    // Steam Workshop item ids have 10 digits, like a phone number: only those exact links are left out.
    const everything = JSON.stringify(content).replace(
      /https:\/\/steamcommunity\.com\/sharedfiles\/filedetails\/\?id=\d+/g,
      '',
    )
    expect(everything).not.toMatch(/\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/)
  })
})
