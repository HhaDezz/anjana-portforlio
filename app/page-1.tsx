import ThemeToggle from "./components/ThemeToggle";
import Trace from "./components/Trace";
import {
  site,
  experience,
  projects,
  education,
  certifications,
  extras,
  type Project,
} from "./data";

const projectGroups = [
  {
    kind: "professional",
    title: "Professional",
    lead: "Built at work and for clients",
  },
  {
    kind: "personal",
    title: "Personal",
    lead: "Side projects and tools I made for myself",
  },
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
        <li
          key={t}
          className="rounded-md border border-line px-2 py-0.5 text-[0.8125rem] text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({
  id,
  title,
  lead,
}: {
  id: string;
  title: string;
  lead?: string;
}) {
  return (
    <div data-reveal className="mb-10 max-w-2xl">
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
        <li
          key={p.name}
          data-reveal
          className="project-row relative grid gap-4 py-8 md:grid-cols-[1fr_1.4fr_12rem] md:gap-10"
        >
          <div>
            <h4 className="project-title display text-xl font-semibold transition-colors sm:text-2xl">
              {p.name}
            </h4>
            <p className="mt-1 text-sm text-muted">{p.context}</p>
          </div>
          <div className="max-w-xl">
            <p>{p.summary}</p>
            {p.highlights && (
              <ul className="mt-4 space-y-1.5 text-[0.9375rem]">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
                    />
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
                className="btn btn-sm btn-soft"
              >
                View live site
                <svg
                  className="arrow"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            ) : (
              <span className="text-sm text-muted md:text-right">
                {p.noDemo ?? "Internal system, no public demo"}
              </span>
            )}
            {p.repoUrl && (
              <a
                href={p.repoUrl}
                target={p.repoUrl === "#" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={`View the code for ${p.name}`}
                className="btn btn-sm btn-outline"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                </svg>
                View code
              </a>
            )}
            {p.note && (
              <p className="mt-1 basis-full text-sm text-muted md:text-right">
                {p.note.split(": ").map((part, i) => (
                  <span
                    key={i}
                    className={
                      i === 0
                        ? "block"
                        : "block whitespace-nowrap text-[0.8125rem] text-text"
                    }
                  >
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

      <header className="site-header sticky top-0 z-40 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <a
            href="#top"
            className="display text-lg font-semibold"
            aria-label={`${site.name}, back to top`}
          >
            Anjana<span className="text-accent">.</span>
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <ul className="hidden items-center gap-1 sm:flex">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    data-nav
                    className="nav-link rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-text"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="rounded-md px-3 py-2 text-sm text-muted hover:text-text sm:hidden"
            >
              Contact
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <div className="relative overflow-hidden" data-section="top">
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0 -z-10"
          />
          <section
            id="top"
            className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-8 sm:pt-24"
          >
            <p
              className="enter mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-raised/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur-sm"
              style={{ ["--d" as string]: 0 }}
            >
              <span
                className="status-dot relative size-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              {site.role} at{" "}
              {experience[0].company.replace(" Information System", "")}
              <span className="hidden sm:inline">, {site.location}</span>
            </p>
            <h1 className="enter-name display max-w-4xl text-[clamp(2.75rem,8vw,6rem)] font-bold">
              {site.name}
            </h1>
            <p
              className="enter mt-6 max-w-3xl text-balance text-xl leading-relaxed text-muted sm:text-2xl"
              style={{ ["--d" as string]: 3 }}
            >
              I build the API, the query behind it, and the page that ranks for
              it.
            </p>
            <div
              className="enter mt-9 flex flex-wrap gap-3"
              style={{ ["--d" as string]: 4 }}
            >
              <a href={`mailto:${site.email}`} className="btn btn-lg btn-solid">
                Email me
              </a>
              <a href={site.cv} className="btn btn-lg btn-outline">
                Download CV
              </a>
            </div>

            <div className="enter mt-16" style={{ ["--d" as string]: 5 }}>
              <Trace />
            </div>
          </section>
        </div>

        {/* Experience */}
        <section
          aria-labelledby="work"
          data-section="work"
          className="border-t border-line"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
            <SectionHeading
              id="work"
              title="Work"
              lead="Backend systems by day, fast front-ends and SEO along the way."
            />
            <ol className="timeline relative space-y-12 border-l border-line pl-6 sm:pl-10">
              {experience.map((job, i) => (
                <li
                  key={job.company}
                  data-reveal
                  className="relative"
                  style={{ ["--d" as string]: i }}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[1.85rem] top-2 size-3 rounded-full border-2 sm:-left-[2.85rem] ${
                      job.current
                        ? "status-dot border-accent bg-accent"
                        : "border-rail bg-bg"
                    }`}
                  />
                  <div className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-10">
                    <div>
                      <p className="text-sm text-muted">{job.period}</p>
                      <p className="text-sm text-muted">{job.place}</p>
                    </div>
                    <div className="max-w-2xl">
                      <h3 className="display text-2xl font-semibold">
                        {job.role}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-accent">
                        {job.company}
                        {job.current && (
                          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-medium">
                            Current
                          </span>
                        )}
                      </p>
                      <ul className="mt-4 space-y-2 text-[1.0625rem]">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[0.7em] h-px w-3 shrink-0 bg-muted"
                            />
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
        <section
          aria-labelledby="projects"
          data-section="projects"
          className="border-t border-line bg-raised/50"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
            <SectionHeading
              id="projects"
              title="Projects"
              lead="What I've built at work, and what I build for myself."
            />
            <div className="space-y-16">
              {projectGroups.map((g) => (
                <div key={g.kind} aria-labelledby={`projects-${g.kind}`}>
                  <div
                    data-reveal
                    className="mb-2 flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <h3
                      id={`projects-${g.kind}`}
                      className="display text-2xl font-semibold text-accent"
                    >
                      {g.title}
                    </h3>
                    <p className="text-sm text-muted">{g.lead}</p>
                  </div>
                  <ProjectList
                    items={projects.filter((p) => p.kind === g.kind)}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section
          aria-labelledby="about"
          data-section="about"
          className="border-t border-line"
        >
          <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading id="about" title="About" />
              <div data-reveal className="max-w-2xl space-y-4 text-lg">
                <p>
                  I&apos;m a software engineer from Horana, now working in
                  Colombo. Most of my day is spent on the backend: Spring Boot
                  services, SQL stored procedures, and database designs that
                  stay fast as the data grows.
                </p>
                <p className="text-muted">
                  I&apos;ve also spent time on the other end of the request,
                  building React and Next.js sites that load quickly and rank
                  well. I like work that crosses both, and I&apos;m happiest on
                  a team that builds things carefully.
                </p>
              </div>

              <div data-reveal>
                <h3 className="display mt-12 text-2xl font-semibold">
                  Education
                </h3>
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
            </div>

            <div className="space-y-12 lg:pt-24">
              <div data-reveal>
                <h3 className="display text-2xl font-semibold">
                  Certifications
                </h3>
                <ul className="mt-5 space-y-4">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-sm text-muted">{c.by}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal style={{ ["--d" as string]: 1 }}>
                <h3 className="display text-2xl font-semibold">Outside work</h3>
                <ul className="mt-5 space-y-3">
                  {extras.map((x) => (
                    <li
                      key={x.name}
                      className="flex items-baseline justify-between gap-4 border-b border-line pb-3"
                    >
                      <span>{x.name}</span>
                      <span className="shrink-0 text-sm text-muted">
                        {x.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          aria-labelledby="contact"
          data-section="contact"
          className="relative overflow-hidden border-t border-line"
        >
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0 -z-10"
          />
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
            <h2
              id="contact"
              data-reveal
              className="display max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)] font-bold"
            >
              Have a role or a project in mind?
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-xl text-lg text-muted"
              style={{ ["--d" as string]: 1 }}
            >
              I&apos;m open to software engineering roles and freelance work.
              Email is the quickest way to reach me.
            </p>
            <div
              data-reveal
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ ["--d" as string]: 2 }}
            >
              <a
                href={`mailto:${site.email}`}
                className="email-link display break-all pb-1 text-2xl font-semibold text-accent sm:text-4xl"
              >
                {site.email}
              </a>
              <button
                type="button"
                data-copy={site.email}
                className="btn btn-sm btn-outline"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span data-copy-label aria-live="polite">
                  Copy email
                </span>
              </button>
            </div>
            <p data-reveal className="mt-8" style={{ ["--d" as string]: 3 }}>
              <a
                href={site.linkedin}
                className="link-underline text-muted hover:text-text"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-8 text-sm text-muted sm:px-8">
          <p>© 2026 {site.name}</p>
          <p className="flex items-center gap-4">
            <span>Built with Next.js and Tailwind CSS</span>
            <a href="#top" className="link-underline hover:text-text">
              Back to top
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
