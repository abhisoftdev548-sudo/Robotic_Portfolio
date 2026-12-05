/* eslint-disable @next/next/no-img-element */
import { projects, type Project } from "@/data/projects";
import TiltCard from "../ui/TiltCard";
import { GitHubIcon } from "../ui/Icons";

function Preview({ p }: { p: Project }) {
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-xl border border-line bg-[color-mix(in_srgb,#8b5cf6_16%,#080808)]">
      {p.image ? (
        <img src={p.image} alt={`${p.name} preview`} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <>
        <span aria-hidden="true" className="spin-slow absolute -right-8 -top-8 size-32 border-2 border-[#8b5cf6]" />
        <span aria-hidden="true" className="float absolute bottom-5 left-6 size-10 bg-[#8b5cf6]" />
        <div aria-hidden="true" className="relative w-3/5 rounded-xl border border-line bg-card p-4 transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-110">
          <div className="mb-4 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 bg-line" />)}</div>
          <p className="font-display text-xl font-semibold sm:text-2xl">{p.name}</p>
          <div className="mt-4 h-2 w-3/4 bg-line" />
          <div className="mt-2 h-2 w-1/2 bg-line" />
          <div className="mt-4 h-6 w-20 bg-[#8b5cf6]" />
        </div>
        </>
      )}
    </div>
  );
}

function Links({ p }: { p: Project }) {
  const soon = "btn border-dashed border-line px-5 py-2.5 text-muted";
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {p.live
        ? <a className="btn-primary px-5 py-2.5" href={p.live} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
        : <span className={soon}>Live demo coming soon</span>}
      {p.github
        ? <a className="btn-ghost px-5 py-2.5" href={p.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" />GitHub Repository</a>
        : <span className={soon}>Repository coming soon</span>}
    </div>
  );
}

function Body({ p }: { p: Project }) {
  return (
    <div>
      <p className="text-sm text-violet">{p.status}</p>
      <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{p.name}</h3>
      <p className="mt-3 leading-relaxed text-muted"><strong className="font-semibold text-white">Problem: </strong>{p.problem}</p>
      <h4 className="mt-4 text-sm font-semibold">Key features</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted marker:text-violet">
        {p.features.map((x) => <li key={x}>{x}</li>)}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-muted"><strong className="font-semibold text-white">My work: </strong>{p.work}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {p.tech.map((t) => <li key={t} className="rounded-xl border border-line px-3 py-1 text-xs text-white">{t}</li>)}
      </ul>
      <Links p={p} />
    </div>
  );
}

/** Cards stick and slide over one another as you scroll. */
export default function Projects() {
  return (
    <div className="space-y-8">
      {projects.map((p, i) => (
        <div key={p.name} className="stick" style={{ top: `${84 + i * 18}px` }}>
          <TiltCard max={3} className="grid gap-6 p-5 sm:p-6 xl:grid-cols-[0.8fr_1fr] xl:items-center">
            <Preview p={p} /><Body p={p} />
          </TiltCard>
        </div>
      ))}
    </div>
  );
}
