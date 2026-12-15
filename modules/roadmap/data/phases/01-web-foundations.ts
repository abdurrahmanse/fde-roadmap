import type { PhaseDraft } from "../../types";

export const webFoundations: PhaseDraft = {
  slug: "web-foundations",
  title: "Web Foundations",
  tagline: "Understand the platform before the frameworks.",
  summary:
    "How the web actually works, semantic HTML, modern CSS layout and Git. This is the bedrock every later phase stands on.",
  icon: "globe",
  accent: "indigo",
  level: "Beginner",
  skills: ["HTML5", "Modern CSS", "Flexbox & Grid", "Git & GitHub", "DevTools"],
  outcomes: [
    "Explain what happens between typing a URL and seeing a page",
    "Build responsive layouts with Flexbox and Grid",
    "Use Git branches and pull requests confidently",
  ],
  prerequisites: [],
  project: {
    title: "Responsive Personal Landing Page",
    description:
      "Hand-code a polished, accessible, responsive one-page site with no frameworks and deploy it.",
    deliverables: ["Semantic HTML", "Mobile-first CSS", "Deployed on GitHub Pages"],
  },
  resources: [
    { title: "MDN Web Docs — Learn Web Development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", kind: "docs", free: true },
    { title: "web.dev Learn CSS", url: "https://web.dev/learn/css", kind: "course", free: true },
    { title: "Pro Git (book)", url: "https://git-scm.com/book/en/v2", kind: "book", free: true },
    { title: "Flexbox Froggy", url: "https://flexboxfroggy.com", kind: "tool", free: true },
  ],
  days: [
    { title: "How the web works", topics: ["HTTP", "DNS", "Browsers & rendering"], task: "Trace a request in the Network tab and write a one-page explanation.", hours: 3 },
    { title: "Semantic HTML", topics: ["Landmarks", "Forms", "Accessibility basics"], task: "Mark up a blog article using only semantic elements.", hours: 3 },
    { title: "CSS fundamentals", topics: ["Box model", "Cascade & specificity", "Units"], task: "Style the article with a typographic scale.", hours: 3 },
    { title: "Flexbox", topics: ["Axes", "Alignment", "Wrapping"], task: "Build a responsive navigation bar and card row.", hours: 3 },
    { title: "CSS Grid", topics: ["Tracks", "Areas", "auto-fit / minmax"], task: "Recreate a magazine-style layout with Grid.", hours: 3 },
    { title: "Git & GitHub", topics: ["Commits", "Branches", "Pull requests"], task: "Ship the landing page through a PR and deploy it.", hours: 4 },
  ],
};
