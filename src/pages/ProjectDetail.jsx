import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import ProjectMedia from '../components/ProjectMedia'
import { SketchDivider, SketchUnderline } from '../components/SketchElements'

function ProjectSchematic({ slug, note }) {
  return (
    <div
      className="rounded-sm border p-6"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
      }}
    >
      <p
        className="mb-4 font-mono text-[11px] uppercase tracking-wider"
        style={{ color: 'var(--accent)' }}
      >
        // Technical Diagram
      </p>

      {slug === 'fluid-simulator' && (
        <svg viewBox="0 0 360 180" fill="none" className="h-auto w-full">
          <path
            d="M20 30H140M20 70H140M20 110H140M20 150H140M20 30V150M60 30V150M100 30V150M140 30V150"
            stroke="var(--sketch)"
            strokeWidth="1"
            opacity="0.45"
          />
          <circle cx="80" cy="90" r="32" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="80" cy="90" r="4" fill="var(--accent)" />
          <circle cx="68" cy="78" r="2.5" fill="var(--sketch)" />
          <circle cx="94" cy="84" r="2.5" fill="var(--sketch)" />
          <circle cx="76" cy="105" r="2.5" fill="var(--sketch)" />
          <path d="M155 90H210M202 83L211 90L202 97" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="275" cy="90" r="42" stroke="var(--sketch)" strokeWidth="1.4" />
          <circle cx="275" cy="90" r="18" stroke="var(--accent)" strokeWidth="1.4" />
          <circle cx="275" cy="90" r="3.5" fill="var(--accent)" />
          <text x="20" y="170" fill="var(--text-secondary)" className="font-mono text-[10px]">
            Uniform Grid (3x3 scan)
          </text>
          <text x="232" y="170" fill="var(--text-secondary)" className="font-mono text-[10px]">
            SPH Kernel Radius h
          </text>
        </svg>
      )}

      {slug === 'astra-ai' && (
        <svg viewBox="0 0 360 180" fill="none" className="h-auto w-full">
          <rect x="20" y="62" width="84" height="52" rx="4" stroke="var(--sketch)" strokeWidth="1.4" />
          <text x="62" y="92" textAnchor="middle" fill="var(--text-primary)" className="font-mono text-[11px]">
            UI / Voice
          </text>
          <path d="M104 88H142M135 82L143 88L135 94" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="144" y="54" width="96" height="68" rx="4" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="192" y="84" textAnchor="middle" fill="var(--text-primary)" className="font-mono text-[11px]">
            Ollama
          </text>
          <text x="192" y="102" textAnchor="middle" fill="var(--text-secondary)" className="font-mono text-[10px]">
            Llama 3.1
          </text>
          <path d="M240 88H274M267 82L275 88L267 94" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="276" y="62" width="68" height="52" rx="4" stroke="var(--sketch)" strokeWidth="1.4" />
          <text x="310" y="92" textAnchor="middle" fill="var(--text-primary)" className="font-mono text-[11px]">
            SQLite
          </text>
          <text x="20" y="160" fill="var(--text-secondary)" className="font-mono text-[10px]">
            100% Local Async Pipeline · Zero Cloud Calls
          </text>
        </svg>
      )}

      {slug === 'traditional-sdl-ray-caster' && (
        <svg viewBox="0 0 360 180" fill="none" className="h-auto w-full">
          <path
            d="M20 30H140M20 70H140M20 110H140M20 150H140M20 30V150M60 30V150M100 30V150M140 30V150"
            stroke="var(--sketch)"
            strokeWidth="1"
            opacity="0.4"
          />
          <rect x="100" y="30" width="40" height="40" fill="var(--sketch)" opacity="0.25" />
          <circle cx="48" cy="122" r="4" fill="var(--accent)" />
          <path d="M48 122L100 46M48 122L118 68M48 122L134 94" stroke="var(--accent)" strokeWidth="1.4" />
          <path d="M158 90H202M194 83L203 90L194 97" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="220" y="38" width="118" height="104" stroke="var(--sketch)" strokeWidth="1.2" />
          <line x1="242" y1="54" x2="242" y2="126" stroke="var(--accent)" strokeWidth="4" opacity="0.5" />
          <line x1="262" y1="48" x2="262" y2="132" stroke="var(--accent)" strokeWidth="4" opacity="0.75" />
          <line x1="282" y1="46" x2="282" y2="134" stroke="var(--accent)" strokeWidth="4" />
          <line x1="302" y1="52" x2="302" y2="128" stroke="var(--accent)" strokeWidth="4" opacity="0.7" />
          <line x1="322" y1="62" x2="322" y2="118" stroke="var(--accent)" strokeWidth="4" opacity="0.45" />
          <text x="20" y="170" fill="var(--text-secondary)" className="font-mono text-[10px]">
            2D Grid Ray Cast
          </text>
          <text x="220" y="170" fill="var(--text-secondary)" className="font-mono text-[10px]">
            3D Slice Projection
          </text>
        </svg>
      )}

      {slug === 'advanced-bookmarks' && (
        <svg viewBox="0 0 360 180" fill="none" className="h-auto w-full">
          <rect x="115" y="20" width="130" height="34" rx="4" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="180" y="41" textAnchor="middle" fill="var(--text-primary)" className="font-mono text-[11px]">
            Fuzzy Search Input
          </text>
          <path d="M180 54V82M180 82H75V104M180 82V104M180 82H285V104" stroke="var(--sketch)" strokeWidth="1.3" />
          <rect x="25" y="104" width="100" height="34" rx="4" stroke="var(--sketch)" strokeWidth="1.3" />
          <text x="75" y="125" textAnchor="middle" fill="var(--text-secondary)" className="font-mono text-[10px]">
            Levenshtein
          </text>
          <rect x="135" y="104" width="90" height="34" rx="4" stroke="var(--sketch)" strokeWidth="1.3" />
          <text x="180" y="125" textAnchor="middle" fill="var(--text-secondary)" className="font-mono text-[10px]">
            Activity Log
          </text>
          <rect x="235" y="104" width="100" height="34" rx="4" stroke="var(--sketch)" strokeWidth="1.3" />
          <text x="285" y="125" textAnchor="middle" fill="var(--text-secondary)" className="font-mono text-[10px]">
            Chrome Sync
          </text>
        </svg>
      )}

      <p
        className="mt-4 font-mono text-xs"
        style={{ color: 'var(--text-secondary)' }}
      >
        {note}
      </p>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const project = PROJECTS[currentIndex]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-24">
        <h1 className="font-display text-3xl font-bold">Project not found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 font-mono text-sm"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </main>
    )
  }

  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  return (
    <main className="mx-auto max-w-5xl px-6 pt-12 pb-24">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs transition-opacity hover:opacity-80"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ArrowLeft size={14} /> Back to Projects
      </Link>

      {/* Project Header */}
      <header className="mt-8">
        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
          /projects/{project.slug}
        </p>

        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {project.title}
        </h1>

        <p
          className="mt-4 max-w-2xl text-lg leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.shortIntro}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border px-3 py-1 font-mono text-xs"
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

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex flex-col font-mono text-sm font-medium"
            style={{ color: 'var(--accent)' }}
          >
            <span className="inline-flex items-center gap-1.5">
              View Source on GitHub <ArrowUpRight size={16} />
            </span>
            <SketchUnderline className="mt-0.5" />
          </a>
        </div>
      </header>

      {/* Main Hero Media (Plays GIF/Video if detailMedia exists, otherwise shows main image) */}
      <section className="mt-12">
        <ProjectMedia
          project={project}
          aspect="aspect-video"
          useDetailMedia={true}
        />
      </section>

      {/* Extra Images / Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="mt-12">
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Gallery / Additional Views
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {project.gallery.map((item, idx) => (
              <figure
                key={idx}
                className="overflow-hidden rounded-sm border p-3"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className={`aspect-video w-full rounded-sm ${
                    project.contain
                      ? 'object-contain p-2'
                      : 'object-cover object-top'
                  }`}
                  loading="lazy"
                />
                <figcaption
                  className="mt-2.5 font-mono text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <SketchDivider />

      {/* 01 / Overview */}
      <section className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            01 / Context
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight">
            Problem & Goal
          </h2>
        </div>
        <p
          className="text-base leading-relaxed md:col-span-8 sm:text-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.overview}
        </p>
      </section>

      <SketchDivider />

      {/* 02 / Architecture & Technical Schematic */}
      <section className="grid items-start gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            02 / System Design
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight">
            Core Architecture
          </h2>
          <ul className="mt-6 space-y-4">
            {project.architecture.map((point, index) => (
              <li
                key={index}
                className="flex gap-3 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span
                  className="font-mono text-xs leading-7"
                  style={{ color: 'var(--accent)' }}
                >
                  0{index + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6">
          <ProjectSchematic slug={project.slug} note={project.diagramNote} />
        </div>
      </section>

      <SketchDivider />

      {/* 03 / Key Technical Challenge & Next Steps */}
      <section className="grid gap-10 md:grid-cols-12">
        <div
          className="rounded-sm border-l-2 p-6 md:col-span-7"
          style={{
            borderColor: 'var(--accent)',
            backgroundColor: 'var(--surface)',
          }}
        >
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            03 / Key Engineering Challenge
          </p>
          <h3 className="font-display mt-2 text-xl font-bold tracking-tight">
            {project.challenge.title}
          </h3>
          <p
            className="mt-3 text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.challenge.description}
          </p>
        </div>

        <div className="md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            04 / Iteration
          </p>
          <h3 className="font-display mt-2 text-xl font-bold tracking-tight">
            What I’d Improve Next
          </h3>
          <ul className="mt-4 space-y-3">
            {project.nextSteps.map((step, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span style={{ color: 'var(--accent)' }}>→</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SketchDivider />

      {/* Next Project Footer */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          Next Project
        </span>
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight sm:text-2xl"
        >
          {nextProject.title}
          <ArrowRight
            size={20}
            style={{ color: 'var(--accent)' }}
            className="transition-transform duration-200 group-hover:translate-x-1.5"
          />
        </Link>
      </div>
    </main>
  )
}