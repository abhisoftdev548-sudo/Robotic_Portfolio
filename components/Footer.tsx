import { nav, site } from "@/data/site";
import BigName from "./ui/BigName";
import SocialLinks from "./ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line pt-12">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold">{site.name}<span className="text-violet">.</span></p>
            <p className="text-muted">{site.role}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-5 text-sm text-muted">
              {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-violet">{n.label}</a></li>)}
            </ul>
          </nav>
          <SocialLinks />
        </div>
        <div className="my-10 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a href="#home" className="btn-ghost px-4 py-2">Back to top ↑</a>
        </div>
      </div>
      <BigName />
    </footer>
  );
}
