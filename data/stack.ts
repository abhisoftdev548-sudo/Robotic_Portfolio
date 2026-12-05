import {
  siCplusplus, siJavascript, siTypescript, siNextdotjs, siReact, siHtml5, siCss, siTailwindcss,
  siNodedotjs, siExpress, siSocketdotio, siMongodb, siRedis, siGit, siGithub, siDocker,
  siPostman, siGoogleappsscript, siMongoose, siBetterauth,
} from "simple-icons";

/** Brand colour, or white when the brand colour is too dark for a black background. */
function visible(hex: string) {
  const [r, g, b] = [0, 2, 4].map((n) => parseInt(hex.slice(n, n + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 60 ? "#FFFFFF" : `#${hex}`;
}

// Remove anything you don't use; add icons from https://simpleicons.org
export const stack = [
  { title: "Frontend Development", items: [siReact, siNextdotjs, siTailwindcss, siHtml5, siCss] },
  { title: "Backend Development", items: [siNodedotjs, siExpress, siSocketdotio, siBetterauth, siGoogleappsscript] },
  { title: "Databases", items: [siMongodb, siMongoose, siRedis] },
  { title: "Programming Languages", items: [siCplusplus, siJavascript, siTypescript] },
  { title: "Tools & Technologies", items: [siGit, siGithub, siDocker, siPostman] },
].map((c) => ({ ...c, items: c.items.map((i) => ({ name: i.title, path: i.path, color: visible(i.hex) })) }));
