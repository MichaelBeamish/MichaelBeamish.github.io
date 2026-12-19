<script setup lang="ts">
// The portfolio itself (task #3): lays out `content.ts`. It knows nothing about the screen or the world behind it —
// it only asks App to lift the screen ("lift"), from The Ink Tank card.
import { onBeforeUnmount, ref, useTemplateRef } from 'vue'
import {
  CONTACT,
  EARLY_PROJECTS,
  EARLY_PROJECTS_INTRO,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  FEATURED,
  PROFILE,
  RECENT_PROJECTS,
  RESUME,
  SITE_SOURCE,
} from './content'
import { formatLastUpdated } from './lastUpdated'
import LinkIcon from './LinkIcon.vue'

defineEmits<{ lift: [] }>()

/** From the deploy workflow (the latest commit's date); absent in local builds, so the footer leaves it out. */
const lastUpdated = formatLastUpdated(import.meta.env.VITE_LAST_UPDATED)

/** Copy-email feedback, and how long it stays before the button resets (ms). */
const COPY = { resetMs: 2500 }
type CopyStatus = 'idle' | 'copied' | 'failed'
const COPY_LABELS: Record<CopyStatus, string> = {
  idle: 'Copy',
  copied: 'Copied!',
  failed: 'Press Ctrl+C',
}
const COPY_ANNOUNCEMENTS: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Email address copied',
  failed:
    'Could not copy automatically. The address is selected: press Ctrl+C, or Command+C on a Mac.',
}

const copyStatus = ref<CopyStatus>('idle')
const emailText = useTemplateRef<HTMLElement>('emailText')
let resetTimer: ReturnType<typeof setTimeout> | undefined

/** Copies the address (Clipboard API: https or localhost). If that fails, selects it for a manual copy. */
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL)
    copyStatus.value = 'copied'
  } catch {
    copyStatus.value = 'failed'
    if (emailText.value) window.getSelection()?.selectAllChildren(emailText.value)
  }
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => (copyStatus.value = 'idle'), COPY.resetMs)
}
onBeforeUnmount(() => clearTimeout(resetTimer))
</script>

<template>
  <main class="page">
    <section id="about" class="about" aria-labelledby="about-title">
      <img :src="PROFILE.photo" :alt="PROFILE.photoAlt" class="photo" width="160" height="160" />
      <div>
        <h1 id="about-title">{{ PROFILE.greeting }}</h1>
        <p class="role">{{ PROFILE.role }}</p>
        <p v-for="(paragraph, i) in PROFILE.about" :key="i">{{ paragraph }}</p>
        <p class="links">
          <a :href="RESUME.href" target="_blank" rel="noopener">
            <LinkIcon :name="RESUME.icon" />
            {{ RESUME.label }}<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>

    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>

      <article class="card featured" aria-labelledby="featured-title">
        <h3 id="featured-title">{{ FEATURED.title }}</h3>
        <p>{{ FEATURED.description }}</p>
        <p v-if="FEATURED.challenge" class="challenge">{{ FEATURED.challenge }}</p>
        <ul class="stack" aria-label="Built with">
          <li v-for="tech in FEATURED.stack" :key="tech">{{ tech }}</li>
        </ul>
        <div class="links">
          <button type="button" class="meet" @click="$emit('lift')">
            Meet the residents <span class="octo" aria-hidden="true">🐙</span>
          </button>
          <a
            v-for="link in FEATURED.links"
            :key="link.href"
            :href="link.href"
            target="_blank"
            rel="noopener"
          >
            <LinkIcon :name="link.icon" />
            {{ link.label
            }}<span class="sr-only"> — {{ FEATURED.title }} (opens in a new tab)</span>
          </a>
        </div>
      </article>

      <article
        v-for="project in RECENT_PROJECTS"
        :key="project.title"
        class="card recent"
        :aria-label="project.title"
      >
        <img
          v-if="project.image"
          :src="project.image"
          :alt="project.imageAlt"
          class="shot"
          width="1280"
          height="480"
          loading="lazy"
        />
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>
        <p v-if="project.challenge" class="challenge">{{ project.challenge }}</p>
        <ul class="stack" aria-label="Built with">
          <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
        </ul>
        <div class="links">
          <a
            v-for="link in project.links"
            :key="link.href"
            :href="link.href"
            target="_blank"
            rel="noopener"
          >
            <LinkIcon :name="link.icon" />
            {{ link.label }}<span class="sr-only"> — {{ project.title }} (opens in a new tab)</span>
          </a>
        </div>
      </article>

      <!-- Native disclosure: closed by default, keyboard + screen-reader friendly, no JS state. -->
      <details class="early">
        <summary>
          <span class="early-title display">Before my first software job</span>
          <span class="early-sub">
            Galvanize student projects, 2018–19 ·
            <span class="when-closed">Show {{ EARLY_PROJECTS.length }} projects</span>
            <span class="when-open">Hide</span>
          </span>
        </summary>
        <p class="early-intro">{{ EARLY_PROJECTS_INTRO }}</p>
        <div class="grid">
          <article v-for="project in EARLY_PROJECTS" :key="project.title" class="card">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="project.imageAlt"
              class="shot"
              width="640"
              height="360"
              loading="lazy"
            />
            <h4>{{ project.title }}</h4>
            <p>{{ project.description }}</p>
            <ul class="stack" aria-label="Built with">
              <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
            </ul>
            <div class="links">
              <a
                v-for="link in project.links"
                :key="link.href"
                :href="link.href"
                target="_blank"
                rel="noopener"
              >
                <LinkIcon :name="link.icon" />
                {{ link.label
                }}<span class="sr-only"> — {{ project.title }} (opens in a new tab)</span>
              </a>
            </div>
          </article>
        </div>
      </details>
    </section>

    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <article v-for="job in EXPERIENCE" :key="job.role + job.dates" class="job">
        <h3>
          {{ job.role }} <span class="company">· {{ job.company }}</span>
        </h3>
        <p class="dates">{{ job.dates }}</p>
        <ul>
          <li v-for="point in job.points" :key="point">{{ point }}</li>
        </ul>
      </article>
      <h3>Education</h3>
      <ul>
        <li v-for="school in EDUCATION" :key="school">{{ school }}</li>
      </ul>
    </section>

    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>Email is the best way to reach me. I'd love to hear from you.</p>
      <div class="email">
        <a :href="`mailto:${EMAIL}`" class="email-link">
          <LinkIcon name="mail" />
          <span ref="emailText">{{ EMAIL }}</span>
        </a>
        <button type="button" class="copy" @click="copyEmail">
          <LinkIcon :name="copyStatus === 'copied' ? 'check' : 'copy'" />
          {{ COPY_LABELS[copyStatus] }}
        </button>
        <!-- Announces the result to screen readers (the button's text change alone may not be read). -->
        <span class="sr-only" role="status">{{ COPY_ANNOUNCEMENTS[copyStatus] }}</span>
      </div>
      <div class="links">
        <a
          v-for="link in [...CONTACT, RESUME]"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener"
        >
          <LinkIcon :name="link.icon" />
          {{ link.label }}<span class="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <span v-if="lastUpdated">
      Last updated <time :datetime="lastUpdated.date">{{ lastUpdated.label }}</time>
    </span>
    <a :href="SITE_SOURCE.href" target="_blank" rel="noopener">
      <LinkIcon :name="SITE_SOURCE.icon" />
      {{ SITE_SOURCE.label }}<span class="sr-only"> (opens in a new tab)</span>
    </a>
  </footer>
</template>

<style scoped>
.page {
  max-width: 820px;
  margin: 6vh auto 0;
  padding: 0 24px 56px;
  line-height: 1.6;
}
section {
  margin-top: 64px;
}
.about {
  display: flex;
  gap: 32px;
  align-items: flex-start;
  margin-top: 0;
}
.photo {
  flex: none;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.35);
  object-fit: cover;
}
h1 {
  font-size: clamp(2rem, 5vw, 3.2rem);
  line-height: 1.15;
  margin: 0.2em 0 0.1em;
}
.role {
  margin-top: 0;
  color: #ffe9b0;
}
h2 {
  position: relative;
  font-size: 1.7rem;
  padding-bottom: 0.35em;
}
/* A glowing underline that fades out, like light from the shells on the sea floor. */
h2::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, #8ee6ff, rgba(255, 233, 176, 0.55) 45%, transparent);
  box-shadow: 0 0 10px rgba(120, 225, 255, 0.45);
}
.card {
  padding: 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}
/* Bioluminescence: a card glows softly (and lifts a touch) on hover — and on keyboard focus inside it. */
.card:hover,
.card:focus-within {
  transform: translateY(-2px);
  border-color: rgba(142, 230, 255, 0.5);
  box-shadow:
    0 0 0 1px rgba(142, 230, 255, 0.15),
    0 8px 28px rgba(80, 200, 255, 0.2);
}
.card h3,
.card h4 {
  margin: 0 0 0.3em;
  font-size: 1.2rem;
}
.card p {
  margin: 0 0 0.8em;
}
/* A card's screenshot runs edge to edge; width/height reserve its space so nothing jumps when it loads. */
.shot {
  display: block;
  width: calc(100% + 40px);
  height: auto;
  aspect-ratio: 16 / 9;
  margin: -18px -20px 14px;
  border-radius: 13px 13px 0 0;
  object-fit: cover;
}
.featured {
  border-color: rgba(255, 233, 176, 0.45);
  box-shadow: 0 0 24px rgba(255, 233, 176, 0.08);
}
.recent {
  margin-top: 20px;
}
.recent .shot {
  aspect-ratio: 8 / 3; /* a banner, so the picture doesn't crowd out the words */
}

/* Sections rise gently into view as you scroll — pure CSS, tied to scroll position (scroll-driven animations).
   Browsers without support, and anyone who prefers reduced motion, just see the content. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .page > section:not(.about) {
      animation: rise linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
  }
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
/* The 2018–19 group: a clearly separate, collapsed section. */
.early {
  margin-top: 40px;
  border-top: 1px dashed rgba(255, 255, 255, 0.25);
  padding-top: 16px;
}
.early summary {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 10px;
  align-items: baseline;
  cursor: pointer;
  list-style: none; /* our own chevron instead of the default triangle */
  border-radius: 8px;
}
.early summary::-webkit-details-marker {
  display: none;
}
.early summary::before {
  content: '▸';
  grid-row: span 2;
  color: #ffe9b0;
  transition: transform 0.2s ease;
}
.early[open] summary::before {
  transform: rotate(90deg);
}
.early summary:focus-visible {
  outline: 2px solid #ffe9b0;
  outline-offset: 4px;
}
.early-title {
  font-size: 1.15rem;
  font-weight: 700;
}
.early-sub {
  font-size: 0.95rem;
  opacity: 0.85;
}
.when-closed,
.when-open {
  color: #ffe9b0;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.early[open] .when-closed,
.early:not([open]) .when-open {
  display: none;
}
.early-intro {
  margin: 14px 0 16px;
  opacity: 0.9;
}
.challenge {
  font-weight: 600;
  color: #ffe9b0;
}
@media (prefers-reduced-motion: reduce) {
  .early summary::before,
  .card {
    transition: none;
  }
  .card:hover,
  .card:focus-within {
    transform: none; /* keep the glow, drop the movement */
  }
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}
.stack li {
  padding: 1px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  font-size: 0.8rem;
}
.links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
}
.links a,
.email-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
/* Contact: the address itself, visible and copyable — not everyone has a mail app set up for mailto: links. */
.email {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  margin-bottom: 16px;
  font-size: 1.1rem;
}
.email-link {
  word-break: break-all;
}
.copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 7.5em; /* the text changes (Copy → Copied!) without the button jumping */
  justify-content: center;
  padding: 5px 12px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
}
.copy:hover,
.copy:focus-visible {
  background: rgba(255, 255, 255, 0.18);
  outline: 2px solid #ffe9b0;
  outline-offset: 2px;
}
a {
  color: #ffe9b0;
  text-underline-offset: 3px;
}
a:focus-visible {
  outline: 2px solid #ffe9b0;
  outline-offset: 2px;
}
.meet {
  padding: 8px 14px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.meet:hover,
.meet:focus-visible {
  background: rgba(255, 255, 255, 0.18);
  outline: 2px solid #ffe9b0;
  outline-offset: 2px;
}
.job h3 {
  margin-bottom: 0;
  font-size: 1.1rem;
}
.company {
  font-weight: 400;
}
.dates {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.8;
}
/* A quiet line under everything: when the site last changed, and where its code lives. */
.footer {
  max-width: 820px;
  margin: 0 auto;
  padding: 20px 24px 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.85rem;
  color: rgba(238, 243, 247, 0.72);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 24px;
}
.footer a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 600px) {
  .about {
    flex-direction: column;
    gap: 12px;
  }
  .photo {
    width: 112px;
    height: 112px;
  }
  section {
    margin-top: 48px;
  }
}
</style>
