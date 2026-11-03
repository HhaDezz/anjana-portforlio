import { trace, languages } from "../data";

export default function Trace() {
  return (
    <figure
      aria-labelledby="trace-caption"
      className="rounded-xl border border-line bg-raised p-5 sm:p-7"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 font-mono text-sm">
        <span className="text-text">
          GET <span className="text-accent">/anjana</span>
        </span>
        <span className="text-muted">{trace.length - 1} spans, one engineer</span>
      </div>

      <ol className="space-y-5">
        {trace.map((s, i) => (
          <li key={s.label} className="grid gap-x-6 gap-y-2 sm:grid-cols-[13rem_1fr] sm:items-center">
            <div className={s.root ? "text-muted text-sm" : "text-sm font-medium"}>{s.label}</div>
            <div>
              <div className="relative h-2 rounded-full bg-line/40">
                <div
                  className={`span-bar absolute inset-y-0 rounded-full ${s.root ? "bg-rail" : "bg-accent"}`}
                  style={{
                    left: `${s.start}%`,
                    width: `${s.width}%`,
                    ["--i" as string]: i,
                  }}
                />
              </div>
              {s.tools.length > 0 && (
                <p
                  className="mt-2 text-sm text-muted sm:pl-[var(--start)]"
                  style={{ ["--start" as string]: `${Math.min(s.start, 60)}%` }}
                >
                  {s.tools.join(", ")}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <figcaption id="trace-caption" className="mt-7 border-t border-line pt-4 text-sm text-muted">
        How one request moves through the work I do. Written in {languages.slice(0, -1).join(", ")} and{" "}
        {languages.at(-1)}.
      </figcaption>
    </figure>
  );
}
