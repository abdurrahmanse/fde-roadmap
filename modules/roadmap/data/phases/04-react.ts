import type { PhaseDraft } from "../../types";

export const react: PhaseDraft = {
  slug: "react",
  title: "React Engineering",
  tagline: "Compose UI from small, predictable pieces.",
  summary:
    "Components, state, effects and the mental model of rendering. Learn hooks properly and when not to reach for them.",
  icon: "atom",
  accent: "cyan",
  level: "Intermediate",
  skills: ["Components & props", "Hooks", "State design", "Forms", "Composition patterns"],
  outcomes: [
    "Design component APIs that compose well",
    "Place state in the right location",
    "Avoid unnecessary effects and re-renders",
  ],
  prerequisites: ["typescript"],
  project: {
    title: "Interactive Kanban Board",
    description:
      "A typed React app with drag and drop, optimistic updates, forms and keyboard accessibility.",
    deliverables: ["Reusable component library", "Custom hooks", "Accessible interactions"],
  },
  resources: [
    { title: "react.dev Learn", url: "https://react.dev/learn", kind: "docs", free: true },
    { title: "Thinking in React", url: "https://react.dev/learn/thinking-in-react", kind: "docs", free: true },
    { title: "Epic React", url: "https://epicreact.dev", kind: "course", free: false },
  ],
  days: [
    { title: "JSX, components, props", topics: ["Rendering", "Children", "Keys"], task: "Build a profile card system.", hours: 3 },
    { title: "State & events", topics: ["useState", "Lifting state", "Controlled inputs"], task: "Create a filterable, sortable list.", hours: 3 },
    { title: "Effects & refs", topics: ["useEffect", "Cleanup", "You might not need an effect"], task: "Sync a component to an external store safely.", hours: 3 },
    { title: "Reducers & context", topics: ["useReducer", "Context", "Derived state"], task: "Implement cart logic with a reducer.", hours: 3 },
    { title: "Custom hooks & patterns", topics: ["Compound components", "Render props", "Hook design"], task: "Extract three reusable hooks from the Kanban board.", hours: 3 },
    { title: "Forms & performance", topics: ["Form actions", "memo", "Transitions"], task: "Add optimistic updates and profile with React DevTools.", hours: 4 },
  ],
};
