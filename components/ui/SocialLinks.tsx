import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { label: "GitHub", href: site.github, I: GitHubIcon },
    { label: "LinkedIn", href: site.linkedin, I: LinkedInIcon },
  ];
  return (
    <ul className={`flex gap-2 ${className}`}>
      {links.map(({ label, href, I }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in new tab)`}
            className="grid size-10 rounded-lg place-items-center rounded-xl border border-line text-muted transition-colors hover:border-violet hover:text-violet">
            <I className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
