import Reveal from "../ui/Reveal";
import { site } from "@/data/site";

// Draft copy: rewrite it in your own words.
const areas = [
  { title: "Frontend Development", text: "Interfaces with React, Next.js, TypeScript and Tailwind CSS." },
  { title: "Backend Development", text: "Server-side logic with Node.js, Express and Google Apps Script." },
  { title: "REST API Development", text: "Endpoints that connect the interface to data, tested with Postman." },
  { title: "Database Management", text: "Modelling and storing application data with MongoDB and Mongoose." },
  { title: "Authentication & Authorization", text: "Sign-in and access control, including work with Better Auth." },
  { title: "Full Stack Web Developer", text: "Bringing frontend, API and database together into one working application, planned architecture first and built in small phases." },
];

export default function About() {
  return (
    <div>
      <div>
        <Reveal>
          <p className="max-w-4xl font-display text-2xl leading-snug sm:text-3xl">
            I&apos;m {site.name}, a <span className="text-violet">Full Stack Web Developer</span>. I work on both sides of a web application: the interface people use and the APIs and data behind it.
          </p>
        </Reveal>
        <ul className="mt-10 space-y-3">
          {areas.map((a) => (
            <li key={a.title} tabIndex={0} className="group rounded-xl border border-line bg-card p-5 transition-transform duration-300 hover:translate-x-2 focus-visible:translate-x-2">
              <h3 className="text-xl font-medium">{a.title}</h3>
              <p className="mt-1 text-muted">{a.text}</p>
              <span aria-hidden="true" className="mt-4 flex h-2 overflow-hidden rounded-full bg-line">
                {["#8B5CF6", "#22D3EE", "#34D399", "#FBBF24", "#FB7185"].map((c, i) => (
                  <span key={c} style={{ background: c, ["--d" as string]: `${i * 120}ms` }} className="bar-fill h-full flex-1" />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
