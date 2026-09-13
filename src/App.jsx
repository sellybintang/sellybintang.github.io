import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/jetbrains-mono'
import { useState } from 'react'
import {
  profile,
  current,
  stats,
  caseStudies,
  otherWork,
  experience,
  skills,
  about,
  education,
} from './data'
import { useReveal, useTheme, useActiveSection } from './hooks'
import { ArchitectureDiagram, ServicesDiagram } from './diagrams'
import {
  IconGithub,
  IconLinkedin,
  IconMail,
  IconDownload,
  IconArrow,
  IconArrowUpRight,
  IconSun,
  IconMoon,
  IconMenu,
  IconClose,
  IconLock,
  IconPin,
} from './icons'

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
// 'top' comes first so no nav item is highlighted while the hero is on screen.
const SECTION_IDS = ['top', ...NAV.map((n) => n.id)]
const DIAGRAMS = { architecture: ArchitectureDiagram, services: ServicesDiagram }

const EYEBROW = 'font-mono text-[11px] uppercase tracking-[0.18em]'
const BTN_PRIMARY =
  'inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-accent'
const BTN_SECONDARY =
  'inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/30'
const ICON_LINK =
  'grid h-11 w-11 place-items-center rounded-full text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink'

/* ------------------------------------------------------------------ shared */

function Tag({ children }) {
  return (
    <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11.5px] text-ink-2">
      {children}
    </span>
  )
}

function Dots({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
          <span className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function Section({ id, index, label, title, intro, children }) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <header className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className={`${EYEBROW} text-ink-3`}>
            <span className="text-accent">{index}</span> / {label}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-ink">{title}</h2>
          {intro && <p className="mt-4 text-sm leading-relaxed text-ink-3">{intro}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------- nav */

function Nav() {
  const [dark, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-[12px] font-bold tracking-tight text-bg">
            SB
          </span>
          <span className="text-sm font-semibold">Selly Bintang</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === n.id ? 'bg-ink/5 font-semibold text-ink' : 'text-ink-3 hover:text-ink'
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            {dark ? <IconSun width={18} height={18} /> : <IconMoon width={18} height={18} />}
          </button>
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg transition-colors hover:bg-accent sm:inline-flex"
          >
            <IconDownload width={15} height={15} /> CV
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-ink/5 md:hidden"
          >
            {open ? <IconClose width={18} height={18} /> : <IconMenu width={18} height={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg px-6 pb-5 md:hidden">
          {NAV.map((n) => (
            <li key={n.id} className="border-b border-line">
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3.5 text-base text-ink-2">
                {n.label}
              </a>
            </li>
          ))}
          <li className="pt-5">
            <a href={profile.resume} download className={BTN_PRIMARY}>
              <IconDownload width={16} height={16} /> Download CV
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}

/* -------------------------------------------------------------------- hero */

function CurrentCard() {
  return (
    <aside
      aria-label="Current position"
      className="reveal rounded-2xl border border-line bg-surface p-6 shadow-[0_24px_48px_-32px_rgb(17_20_24/0.35)] sm:p-7"
    >
      <p className={`${EYEBROW} text-ink-3`}>Currently</p>
      <p className="mt-2 text-xl font-bold tracking-tight text-ink">{current.role}</p>

      <ol className="mt-6 space-y-5 border-l border-dashed border-line pl-5">
        <li className="relative">
          <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-ink ring-4 ring-surface" aria-hidden="true" />
          <p className="text-xs text-ink-3">Employer</p>
          <p className="font-semibold text-ink">{current.employer}</p>
        </li>
        <li className="relative">
          <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" aria-hidden="true" />
          <p className="text-xs text-ink-3">Outsourced to</p>
          <p className="font-semibold text-ink">{current.client}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-3">{current.clientNote}</p>
        </li>
      </ol>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <span className="font-mono text-xs text-ink-3">Since {current.since}</span>
        <span className="flex flex-wrap gap-1.5">
          {current.stack.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </span>
      </div>
    </aside>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-12%] h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <div className="min-w-0">
          {profile.available && (
            <p className="reveal mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new opportunities
            </p>
          )}
          <p className={`reveal ${EYEBROW} text-ink-3`}>
            {profile.role} · {profile.location}
          </p>
          <h1 className="reveal mt-4 text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-balance text-ink">
            {profile.name}
          </h1>
          <p className="reveal mt-7 max-w-xl text-lg leading-relaxed text-ink-2">{profile.intro}</p>

          <div className="reveal mt-9 flex flex-wrap items-center gap-3">
            <a href={profile.resume} download className={BTN_PRIMARY}>
              <IconDownload width={16} height={16} /> Download CV
            </a>
            <a href={`mailto:${profile.email}`} className={BTN_SECONDARY}>
              <IconMail width={16} height={16} /> Email me
            </a>
            <span className="flex items-center">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={ICON_LINK}>
                <IconGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={ICON_LINK}>
                <IconLinkedin />
              </a>
            </span>
          </div>
        </div>

        <CurrentCard />
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-6 sm:mt-20 sm:px-8">
        <ul className="reveal grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {stats.map((s) => (
            <li key={s.label} className="bg-surface px-6 py-5">
              <p className="text-2xl font-bold tracking-tight text-ink">{s.value}</p>
              <p className="mt-1 text-sm text-ink-3">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- work */

function Repos({ repos }) {
  return (
    <div>
      <p className={`${EYEBROW} text-ink-3`}>Code on GitHub</p>
      <ul className="mt-3 grid gap-2">
        {repos.map((r) => (
          <li key={r.name}>
            <a
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-lg border border-line bg-surface px-3 py-2.5 transition-colors hover:border-accent/50"
            >
              <span className="flex items-center justify-between gap-2 font-mono text-[12.5px] font-medium text-ink">
                {r.name}
                <IconArrowUpRight width={14} height={14} className="shrink-0 text-ink-3 transition-colors group-hover:text-accent" />
              </span>
              <span className="mt-1 text-xs leading-snug text-ink-3">{r.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CaseStudy({ c }) {
  const Diagram = DIAGRAMS[c.diagram]
  return (
    <article className="reveal overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="p-6 sm:p-8">
          <p className={`${EYEBROW} text-accent`}>
            {c.kind} · {c.year}
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance text-ink">{c.title}</h3>

          <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-ink-3">{c.via ? 'Client' : 'Company'}</dt>
              <dd className="font-semibold text-ink">
                {c.client}
                {c.via && <span className="block text-xs font-normal text-ink-3">via {c.via}</span>}
              </dd>
            </div>
            <div>
              <dt className="text-ink-3">Role</dt>
              <dd className="font-semibold text-ink">{c.role}</dd>
            </div>
          </dl>

          <p className="mt-5 text-[15px] leading-relaxed text-ink-2">{c.summary}</p>

          <h4 className={`${EYEBROW} mt-7 text-ink-3`}>What I did</h4>
          <div className="mt-3">
            <Dots items={c.did} />
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {c.stack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          {c.note && (
            <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-bg px-4 py-3 text-xs leading-relaxed text-ink-3">
              <IconLock width={15} height={15} className="mt-px shrink-0" />
              {c.note}
            </p>
          )}
        </div>

        <figure className="flex flex-col gap-4 border-t border-line bg-bg/50 p-6 sm:p-8 lg:border-t-0 lg:border-l">
          <Diagram className="w-full" />
          <figcaption className="text-xs text-ink-3">{c.caption}</figcaption>
          {c.repos && <Repos repos={c.repos} />}
        </figure>
      </div>
    </article>
  )
}

function Work() {
  return (
    <Section id="work" index="01" label="Work" title="Selected work" intro="Projects from my current role and my internship.">
      <div className="space-y-8">
        {caseStudies.map((c) => (
          <CaseStudy key={c.id} c={c} />
        ))}
        <p className="reveal rounded-2xl border border-dashed border-line p-6 text-[15px] leading-relaxed sm:p-7">
          {otherWork}{' '}
          <a href="#contact" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
            Get in touch <IconArrow width={15} height={15} />
          </a>
        </p>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------- experience */

function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Experience">
      <ol className="relative border-l border-line pl-8">
        {experience.map((job) => (
          <li key={job.company + job.period} className="reveal relative pb-12 last:pb-0">
            <span
              className={`absolute -left-[38.5px] top-1.5 h-3 w-3 rounded-full ring-4 ring-bg ${
                job.current ? 'bg-accent' : 'bg-line'
              }`}
              aria-hidden="true"
            />
            <p className="font-mono text-xs text-ink-3">{job.period}</p>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-ink">{job.role}</h3>
            <p className="mt-0.5 text-sm font-semibold text-accent">{job.company}</p>
            {job.client && <p className="mt-0.5 text-sm text-ink-3">{job.client}</p>}
            <div className="mt-4">
              <Dots items={job.points} />
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {job.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* ------------------------------------------------------------------ skills */

function Skills() {
  return (
    <Section id="skills" index="03" label="Skills" title="Skills & tools">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.title} className="reveal bg-surface p-6">
            <h3 className="text-sm font-bold text-ink">{group.title}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------- about */

function About() {
  return (
    <Section id="about" index="04" label="About" title="About me">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="reveal space-y-5 text-[17px] leading-relaxed text-ink-2">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className="reveal space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className={`${EYEBROW} text-ink-3`}>Education</p>
            <p className="mt-3 font-bold text-ink">{education.degree}</p>
            <p className="text-sm text-ink-2">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-ink-3">{education.period}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-3">{education.detail}</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className={`${EYEBROW} text-ink-3`}>Based in</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink-2">
              <IconPin width={16} height={16} /> {profile.location}
            </p>
          </div>
        </aside>
      </div>
    </Section>
  )
}

/* ----------------------------------------------------------------- contact */

function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="reveal relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-bg sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-accent/40 blur-[90px]"
            aria-hidden="true"
          />
          <p className={`${EYEBROW} relative opacity-60`}>05 / Contact</p>
          <h2 className="relative mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Get in touch</h2>
          <p className="relative mt-4 max-w-xl text-base leading-relaxed opacity-75">
            For work enquiries, contact me by email or on LinkedIn. My CV is available as a PDF.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="relative mt-8 inline-block text-2xl font-bold tracking-tight underline decoration-bg/30 underline-offset-8 transition-colors hover:decoration-accent sm:text-4xl"
          >
            {profile.email}
          </a>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full bg-bg px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent hover:text-bg"
            >
              <IconDownload width={16} height={16} /> Download CV
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-bg/60"
            >
              <IconLinkedin width={16} height={16} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-bg/60"
            >
              <IconGithub width={16} height={16} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ footer */

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono">Built with React, Vite &amp; Tailwind CSS</p>
      </div>
    </footer>
  )
}

/* --------------------------------------------------------------------- app */

export default function App() {
  useReveal()

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
