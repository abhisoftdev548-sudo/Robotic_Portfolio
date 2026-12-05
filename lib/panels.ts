// Section metadata. side = where the robot stands (desktop).
export const panels = [
  { id: "about", title: "About Me", hint: "How I work across the stack", side: "right" },
  { id: "projects", title: "Projects", hint: "Software I'm building", side: "left" },
  { id: "stack", title: "Skills & Tech Stack", hint: "Technologies used across my projects", side: "right" },
  { id: "connect", title: "Connect With Me", hint: "GitHub and LinkedIn", side: "left" },
  { id: "contact", title: "Let's talk.", hint: "Tell me about your project", side: "right" },
] as const;

export const SCROLL_EVENT = "scroll-section";
export const scrollToSection = (id: string) => window.dispatchEvent(new CustomEvent(SCROLL_EVENT, { detail: id }));
