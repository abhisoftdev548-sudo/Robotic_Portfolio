import { site } from "@/data/site";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";

const handle = (url: string) => url.replace(/\/+$/, "").split("/").pop();

export default function Connect() {
  const links = [
    { label: "GitHub", note: "See my code, repositories and what I am building.", cta: "View GitHub", href: site.github, color: "#FFFFFF", fill: "#FFFFFF", on: "#080808", Logo: GitHubIcon },
    { label: "LinkedIn", note: "Connect with me and follow my professional journey.", cta: "Connect on LinkedIn", href: site.linkedin, color: "#4C9AFF", fill: "#0A66C2", on: "#FFFFFF", Logo: LinkedInIcon },
    ...site.extraLinks.map((l) => ({ ...l, cta: "Open", color: "#8B5CF6", fill: "#8B5CF6", on: "#080808", Logo: () => <span aria-hidden="true">↗</span> })),
  ];
  return (
    <div>
      <div>
        <div className="grid gap-6 md:grid-cols-2">
          {links.map(({ Logo, ...l }) => (
            <Reveal key={l.label} className="grid">
              <TiltCard color={l.color} className="flex flex-col items-start overflow-hidden p-7 sm:p-9">
                <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 opacity-[0.07] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                  <Logo className="size-48" />
                </span>
                <span className="grid size-16 rounded-xl place-items-center " style={{ background: l.fill, color: l.on }}>
                  <Logo className="size-8" />
                </span>
                <h3 className="mt-6 text-3xl font-semibold">{l.label}</h3>
                <p className="mt-1 max-w-full break-all text-sm text-[var(--accent)]">@{handle(l.href)}</p>
                <p className="mb-7 mt-3 text-muted">{l.note}</p>
                <a href={l.href} target="_blank" rel="noopener noreferrer"
                  className="btn mt-auto border-[var(--accent)] after:absolute after:inset-0 hover:bg-white hover:text-ink">
                  {l.cta} <span aria-hidden="true">↗</span>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
