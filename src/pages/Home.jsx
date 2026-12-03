import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import ProjectMedia from '../components/ProjectMedia'
import {
  HeroSketch,
  SketchCircle,
  SketchDivider,
  SketchUnderline,
} from '../components/SketchElements'

const SKILLS = [
  {
    category: 'Languages',
    items: ['C++', 'C', 'Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    category: 'Graphics & Systems',
    items: ['SDL3', 'OpenGL', 'ImGui', 'Linux'],
  },
  {
    category: 'Web & Backend',
    items: ['React', 'Vite', 'Node.js', 'Express', 'MySQL'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'Ollama', 'SQLite', 'Chrome MV3'],
  },
]

export default function Home() {
  const featuredProject = PROJECTS.find((p) => p.featured)
  const otherProjects = PROJECTS.filter((p) => !p.featured)

  return (
    <main className="mx-auto max-w-6xl px-6 pb-24">
      {/* 1. HERO */}
      <section className="grid items-center gap-12 pt-16 pb-12 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7">
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Digital Sketchbook · Portfolio
          </p>
          <h1 className="font-display mt-4 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Akshat Singh
          </h1>
          <p
            className="mt-5 max-w-xl text-lg leading-relaxed sm:text-xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            Software Developer | Computer Science Student — turning{' '}
            <SketchCircle>ideas</SketchCircle> into real software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/AkshatSingh-90056"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex flex-col text-sm font-medium"
            >
              <span className="inline-flex items-center gap-1.5">
                GitHub <ArrowUpRight size={15} />
              </span>
              <SketchUnderline className="mt-0.5 opacity-80 transition-opacity group-hover:opacity-100" />
            </a>

            <a
              href="https://linkedin.com/in/akshat-singh-811641317/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex flex-col text-sm font-medium"
            >
              <span className="inline-flex items-center gap-1.5">
                LinkedIn <ArrowUpRight size={15} />
              </span>
              <SketchUnderline className="mt-0.5 opacity-80 transition-opacity group-hover:opacity-100" />
            </a>
          </div>
        </div>

        <div className="flex justify-center md:col-span-5 md:justify-end">
          <HeroSketch />
        </div>
      </section>

      <SketchDivider />

      {/* 2. SELECTED PROJECTS (SIMPLIFIED OVERVIEW -> CLICK FOR DETAIL PAGE) */}
      <section id="projects" className="scroll-mt-24">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              01 / Selected Work
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Selected Projects
            </h2>
          </div>
          <span
            className="hidden font-mono text-xs sm:inline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Click any project for technical breakdown →
          </span>
        </div>

        {/* Dominant Featured Project: Fluid Simulator */}
        {featuredProject && (
          <Link
            to={`/projects/${featuredProject.slug}`}
            className="group grid items-center gap-8 border-b pb-14 transition-opacity md:grid-cols-12"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="md:col-span-5">
              <h3 className="font-display text-3xl font-bold tracking-tight">
                {featuredProject.title}
              </h3>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {featuredProject.shortIntro}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featuredProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border px-2.5 py-0.5 font-mono text-xs"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div
                className="mt-6 inline-flex items-center gap-2 font-mono text-sm font-medium"
                style={{ color: 'var(--accent)' }}
              >
                View Project
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1.5"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <ProjectMedia project={featuredProject} aspect="aspect-video" />
            </div>
          </Link>
        )}

        {/* Secondary Projects Row */}
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {otherProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <ProjectMedia project={project} aspect="aspect-[16/10]" />
                </div>

                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  {project.wip && (
                    <span
                      className="rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                      style={{
                        borderColor: 'var(--accent)',
                        color: 'var(--accent)',
                      }}
                    >
                      WIP
                    </span>
                  )}
                </div>

                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.shortIntro}
                </p>
              </div>

              <div className="mt-5">
                <p
                  className="font-mono text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.stack.join(' · ')}
                </p>
                <div
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  View Project
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SketchDivider />

      {/* 3. ABOUT */}
      <section id="about" className="grid scroll-mt-24 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            02 / About
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight">
            How I Build
          </h2>
        </div>
        <div className="space-y-4 md:col-span-8">
          <p
            className="text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            I’m a Computer Science student who enjoys understanding systems from
            the ground up—whether that means writing a 2D particle fluid
            simulator in C++ and OpenGL, running local offline AI workflows with
            Ollama, or shipping practical web and browser tools.
          </p>
          <p
            className="font-mono text-xs"
            style={{ color: 'var(--text-secondary)' }}
          >
            // Based in Greater Noida, India · Focused on systems, backend &
            real-world software.
          </p>
        </div>
      </section>

      <SketchDivider />

      {/* 4. SKILLS (NO PROGRESS BARS) */}
      <section id="skills" className="scroll-mt-24">
        <p
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          03 / Toolkit
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight">
          Skills
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((group) => (
            <div key={group.category}>
              <h3 className="font-display text-base font-semibold">
                {group.category}
              </h3>
              <SketchUnderline className="mt-1 mb-4 max-w-[120px]" />
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <SketchDivider />

      {/* 5. VERIFIED EXPERIENCE & EDUCATION */}
      <section id="experience" className="scroll-mt-24">
        <p
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          04 / Background
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight">
          Experience & Education
        </h2>

        <div
          className="mt-8 divide-y border-t border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-semibold">
                IBM PBEL Virtual Internship
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                IBM Career Education · NASSCOM · AKTU
              </p>
            </div>
            <span
              className="font-mono text-xs"
              style={{ color: 'var(--accent)' }}
            >
              2026
            </span>
          </div>

          <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-semibold">
                B.Tech in Computer Science & Engineering
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Greater Noida Institute of Technology (AKTU)
              </p>
            </div>
            <span
              className="font-mono text-xs"
              style={{ color: 'var(--accent)' }}
            >
              2024 – 2028
            </span>
          </div>
        </div>
      </section>

      <SketchDivider />

      {/* 6. CONTACT */}
      <section id="contact" className="scroll-mt-24 py-8">
        <p
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          05 / Contact
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Let’s build something real.
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-8">
          <a
            href="mailto:vs22022005@gmail.com"
            className="inline-flex items-center gap-2 font-mono text-base font-medium underline underline-offset-8"
            style={{ color: 'var(--accent)' }}
          >
            <Mail size={18} /> vs22022005@gmail.com
          </a>
          <a
            href="https://github.com/AkshatSingh-90056"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/akshat-singh-811641317/"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            LinkedIn ↗
          </a>
        </div>
      </section>
    </main>
  )
}