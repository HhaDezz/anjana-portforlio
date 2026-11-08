import { trace, languages } from "../data";

export default function Trace() {
  return (
    <figure
      aria-labelledby="trace-caption"
      className="trace relative overflow-hidden rounded-2xl border border-line bg-raised/80 p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-7"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-sm">
        <span className="flex items-center gap-2 text-text">
          <span className="rounded bg-accent px-1.5 py-0.5 text-xs font-medium text-accent-ink">
            GET
          </span>
          /anjana
        </span>
        <span className="text-muted">
          {trace.length - 1} spans, one engineer
        </span>
      </div>

      <ol className="space-y-4">
        {trace.map((s, i) => (
          <li
            key={s.label}
            className="trace-row grid gap-x-6 gap-y-2 rounded-lg px-2 py-1.5 transition-colors sm:-mx-2 sm:grid-cols-[13rem_1fr] sm:items-center"
            style={{ ["--i" as string]: i }}
          >
            <div
              className={
                s.root
                  ? "text-sm text-muted"
                  : "trace-label text-sm font-medium transition-colors"
              }
            >
              {s.label}
            </div>
            <div>
              <div className="relative h-2 rounded-full bg-line/40">
                <div
                  className={`span-bar absolute inset-y-0 rounded-full ${s.root ? "bg-rail" : "bg-accent"}`}
                  style={{ left: `${s.start}%`, width: `${s.width}%` }}
                />
              </div>
              {s.tools.length > 0 && (
                <p
                  className="span-tools mt-2 text-sm text-muted sm:pl-[var(--start)]"
                  style={{ ["--start" as string]: `${Math.min(s.start, 60)}%` }}
                >
                  {s.tools.join(", ")}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <figcaption
        id="trace-caption"
        className="mt-6 border-t border-line pt-4 text-sm text-muted"
      >
        How one request moves through the work I do. Written in{" "}
        {languages.slice(0, -1).join(", ")} and {languages.at(-1)}.
      </figcaption>
    </figure>
  );
}
