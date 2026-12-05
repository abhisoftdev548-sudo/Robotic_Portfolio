// Add or edit projects here. Empty links are shown as "coming soon" (never as broken links).
export type Project = {
  name: string;
  status: string;
  problem: string;
  features: string[];
  work: string; // your contribution
  tech: string[];
  live?: string;
  github?: string;
  image?: string; // e.g. "/projects/certificate.png" (put the file in /public/projects)
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Certificate Builder",
    status: "Building",
    problem: "Creating certificates one by one is slow, and a printed certificate is hard to verify.",
    features: ["Bulk PDF certificate generation", "A QR code on every certificate", "Public verification page", "Revoke and restore"],
    work: "Frontend verification page, Apps Script backend, and Google Sheets as the data store.",
    tech: ["HTML", "CSS", "JavaScript", "Google Apps Script", "Google Sheets", "Google Docs", "Google Drive"],
    github: "https://github.com/abhisoftdev548-sudo/certificate-builder",
    live: "",
    featured: true,
  },
  {
    name: "CloudPilot",
    status: "In progress",
    problem: "Hosting and managing virtual servers needs one clear place to work from.",
    features: ["VPS hosting and management platform", "Built one feature per day: frontend, API integration and testing"],
    work: "Full stack: Next.js frontend, Express APIs, MongoDB data layer and application architecture.",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB", "Better Auth", "Redis", "Socket.IO", "Docker"],
    github: "",
    live: "",
  },
  {
    name: "DSA Preparation Platform",
    status: "In progress",
    problem: "DSA preparation material is scattered across many places.",
    features: ["Planned: practice sheets and quizzes", "Planned: mock tests and study plans", "Planned: resources and admin dashboard"],
    work: "Full stack MERN application: React interface, Node.js and Express backend, MongoDB.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "",
    live: "",
  },
];
