import ThemeToggle from "./components/ThemeToggle";
import Trace from "./components/Trace";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { site, experience, projects, education, certifications, extras, type Project } from "./data";

// Links only render once they're real, so visitors never hit a dead end.
// The CV button appears as soon as the PDF exists in public/ (checked at build time).
const hasCv = existsSync(join(process.cwd(), "public", site.cv));
const hasLinkedin = site.linkedin !== "#" && site.linkedin.length > 0;

const projectGroups = [
  { kind: "professional", title: "Professional", lead: "Built at work and for clients" },
  { kind: "personal", title: "Personal", lead: "Side projects and tools I made for myself" },
] as const;

const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line px-2 py-0.5 text-[0.8125rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 id={id} className="display text-4xl font-semibold sm:text-5xl">
        {title}
      </h2>
      {lead && <p className="mt-3 text-muted">{lead}</p>}
    </div>
  );
}

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((p) => (
                <li key={p.name} className="grid gap-4 py-8 md:grid-cols-[1fr_1.4fr_12rem] md:gap-10">
                  <div>
                    <h4 className="display text-xl font-semibold sm:text-2xl">{p.name}</h4>
                    <p className="mt-1 text-sm text-muted">{p.context}</p>
                  </div>
                  <div className="max-w-xl">
                    <p>{p.summary}</p>
                    {p.highlights && (
                      <ul className="mt-4 space-y-1.5 text-[0.9375rem]">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-4">
                      <Tags items={p.stack} />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 md:flex-col md:flex-nowrap md:items-stretch">
                    {p.liveUrl ? (
                      <a
                        href={p.liveUrl}
                        target={p.liveUrl === "#" ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
                      >
                        View live site
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M7 17 17 7M8 7h9v9" />
                        </svg>
                      </a>
                    ) : (
                      <span className="text-sm text-muted md:text-right">{p.noDemo ?? "Internal system, no public demo"}</span>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target={p.repoUrl === "#" ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        aria-label={`View code for ${p.name}`}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                        </svg>
                        View code
                      </a>
                    )}
                    {p.note && (
                      <p className="mt-1 basis-full text-sm text-muted md:text-right">
                        {p.note.split(": ").map((part, i) => (
                          <span key={i} className={i === 0 ? "block" : "block whitespace-nowrap text-[0.8125rem] text-text"}>
                            {i === 0 ? `${part}:` : part}
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <a href="#top" className="display text-lg font-semibold" aria-label={`${site.name}, back to top`}>
            Anjana<span className="text-accent">.</span>
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <ul className="hidden items-center gap-1 sm:flex">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-text">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="rounded-md px-3 py-2 text-sm text-muted hover:text-text sm:hidden">
              Contact
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-8 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="order-2 lg:order-1">
              <p className="mb-6 flex items-center gap-2 text-sm text-muted">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                {site.role} at {experience[0].company.replace(" Information System", "")}, {site.location}
              </p>
              <h1 className="display max-w-4xl text-[clamp(2.75rem,8vw,6rem)] font-bold">{site.name}</h1>
              <p className="mt-6 max-w-3xl text-balance text-xl leading-relaxed text-muted sm:text-2xl">
                I build the API, the query behind it, and the page that ranks for it.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-lg bg-accent px-5 py-3 font-medium text-accent-ink transition-opacity hover:opacity-90"
                >
                  Email me
                </a>
                {hasCv && (
                  <a
                    href={site.cv}
                    download
                    className="rounded-lg border border-line px-5 py-3 font-medium transition-colors hover:border-accent"
                  >
                    Download CV
                  </a>
                )}
              </div>
            </div>

            <figure className="portrait order-1 w-36 sm:w-44 lg:order-2 lg:w-[19rem] xl:w-[21rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/anjana-960.webp"
                srcSet="/anjana-480.webp 480w, /anjana-960.webp 960w"
                sizes="(min-width: 1280px) 336px, (min-width: 1024px) 304px, 192px"
                width={960}
                height={1200}
                alt={`${site.name}, software engineer`}
                fetchPriority="high"
                className="relative z-[1] block aspect-square h-auto w-full rounded-[1.75rem] border border-line object-cover object-[50%_12%] lg:aspect-[4/5]"
              />
            </figure>
          </div>

          <div className="mt-16">
            <Trace />
          </div>
        </section>

        {/* Experience */}
        <section aria-labelledby="work" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
            <SectionHeading id="work" title="Work" lead="Backend systems by day, fast front-ends and SEO along the way." />
            <ol className="relative space-y-12 border-l border-line pl-6 sm:pl-10">
              {experience.map((job) => (
                <li key={job.company} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[1.85rem] top-2 size-3 rounded-full border-2 sm:-left-[2.85rem] ${
                      job.current ? "border-accent bg-accent" : "border-rail bg-bg"
                    }`}
                  />
                  <div className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-10">
                    <div>
                      <p className="text-sm text-muted">{job.period}</p>
                      <p className="text-sm text-muted">{job.place}</p>
                    </div>
                    <div className="max-w-2xl">
                      <h3 className="display text-2xl font-semibold">{job.role}</h3>
                      <p className="mt-1 text-accent">{job.company}</p>
                      <ul className="mt-4 space-y-2 text-[1.0625rem]">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5">
                        <Tags items={job.stack} />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Projects */}
        <section aria-labelledby="projects" className="border-t border-line bg-raised/50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
            <SectionHeading id="projects" title="Projects" lead="What I've built at work, and what I build for myself." />
            <div className="space-y-16">
              {projectGroups.map((g) => (
                <div key={g.kind} aria-labelledby={`projects-${g.kind}`}>
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 id={`projects-${g.kind}`} className="display text-2xl font-semibold text-accent">
                      {g.title}
                    </h3>
                    <p className="text-sm text-muted">{g.lead}</p>
                  </div>
                  <ProjectList items={projects.filter((p) => p.kind === g.kind)} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section aria-labelledby="about" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading id="about" title="About" />
              <div className="max-w-2xl space-y-4 text-lg">
                <p>
                  I&apos;m a software engineer from Horana, now working in Colombo. Most of my day is spent on the
                  backend: Spring Boot services, SQL stored procedures, and database designs that stay fast as the
                  data grows.
                </p>
                <p className="text-muted">
                  I&apos;ve also spent time on the other end of the request, building React and Next.js sites that
                  load quickly and rank well. I like work that crosses both, and I&apos;m happiest on a team that
                  builds things carefully.
                </p>
              </div>

              <h3 className="display mt-12 text-2xl font-semibold">Education</h3>
              <ul className="mt-5 space-y-5">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="font-medium">{e.degree}</p>
                    <p className="text-sm text-muted">
                      {e.school}, {e.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-12 lg:pt-24">
              <div>
                <h3 className="display text-2xl font-semibold">Certifications</h3>
                <ul className="mt-5 space-y-4">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-sm text-muted">{c.by}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="display text-2xl font-semibold">Outside work</h3>
                <ul className="mt-5 space-y-3">
                  {extras.map((x) => (
                    <li key={x.name} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                      <span>{x.name}</span>
                      <span className="shrink-0 text-sm text-muted">{x.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
            <h2 id="contact" className="display max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)] font-bold">
              Have a role or a project in mind?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted">
              I&apos;m open to software engineering roles and freelance work. Email is the quickest way to reach me.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline display mt-10 inline-block break-all text-2xl font-semibold text-accent sm:text-4xl"
            >
              {site.email}
            </a>
            {hasLinkedin && (
              <p className="mt-8">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-muted hover:text-text"
                >
                  LinkedIn
                </a>
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-8 text-sm text-muted sm:px-8">
          <p>© 2026 {site.name}</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
