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
  name: "Cloud Storage Platform",
  status: "In progress",
  problem: "Storing and accessing files across different devices can be difficult without a centralized storage solution.",
  features: [
    "User authentication and account management",
    "Upload and store files securely",
    "View and download uploaded files",
    "Create and manage folders",
    "Delete unwanted files",
    "Simple and user-friendly dashboard"
  ],
  work: "Full stack development involving frontend design, backend APIs, file upload handling, storage management and database integration.",
  tech: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB"
  ],
  github: "",
  live: "",
},


 
{
  name: "ResourcesHub - Educational Resource Platform",
  status: "Completed",
  problem: "Students often struggle to find study materials and academic resources in one organized place.",
  features: [
    "User registration and login",
    "Organized study resources by categories",
    "Access to educational materials and useful links",
    "Dedicated pages for different subjects",
    "Admin panel to add and manage resources",
    "Responsive and user-friendly interface",
    "Contact form for user queries"
  ],
  work: "Full stack development involving user authentication, resource management, category-based navigation, frontend design and backend integration.",
  tech: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "Tailwind CSS",
  ],
  github: "https://github.com/abhisoftdev548-sudo/ResourceHub",
  live: "https://resourceshub.onrender.com/",
  },

];
