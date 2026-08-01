export const docs = [
  {
    id: 1,
    title: "Getting Started",
    description:
      "Install the CLI, scaffold your first project, and run the development server in under five minutes.",
    category: "Basics",
    level: "Beginner",
    readTime: "4 min",
  },
  {
    id: 2,
    title: "Project Structure",
    description:
      "Understand how folders, entry points, and configuration files are organised in a Flux project.",
    category: "Basics",
    level: "Beginner",
    readTime: "6 min",
  },
  {
    id: 3,
    title: "Components",
    description:
      "Build reusable UI blocks, compose them together, and keep your component tree readable.",
    category: "Core",
    level: "Beginner",
    readTime: "8 min",
  },
  {
    id: 4,
    title: "Props & Data Flow",
    description:
      "Pass data from parent to child, set sensible defaults, and validate the shape of your props.",
    category: "Core",
    level: "Beginner",
    readTime: "7 min",
  },
  {
    id: 5,
    title: "State Management",
    description:
      "Track values that change over time with useState and learn when a value truly belongs in state.",
    category: "Core",
    level: "Intermediate",
    readTime: "10 min",
  },
  {
    id: 6,
    title: "Handling Events",
    description:
      "Respond to clicks, typing, and form submissions using synthetic events and handler functions.",
    category: "Core",
    level: "Beginner",
    readTime: "5 min",
  },
  {
    id: 7,
    title: "Conditional Rendering",
    description:
      "Show and hide UI with ternaries, logical AND, and early returns without cluttering your JSX.",
    category: "Core",
    level: "Beginner",
    readTime: "5 min",
  },
  {
    id: 8,
    title: "Lists & Keys",
    description:
      "Render arrays with map, choose stable keys, and avoid the reconciliation bugs bad keys cause.",
    category: "Core",
    level: "Beginner",
    readTime: "6 min",
  },
  {
    id: 9,
    title: "Forms & Inputs",
    description:
      "Build controlled inputs, manage multiple fields with one state object, and validate on submit.",
    category: "Core",
    level: "Intermediate",
    readTime: "9 min",
  },
  {
    id: 10,
    title: "Routing",
    description:
      "Define routes, link between pages, and read the current location with React Router.",
    category: "Routing",
    level: "Intermediate",
    readTime: "8 min",
  },
  {
    id: 11,
    title: "Nested & Dynamic Routes",
    description:
      "Share layouts across pages with Outlet and capture URL segments using route parameters.",
    category: "Routing",
    level: "Intermediate",
    readTime: "10 min",
  },
  {
    id: 12,
    title: "Styling with Tailwind",
    description:
      "Apply utility classes, extract repeated patterns, and keep long class strings maintainable.",
    category: "Styling",
    level: "Beginner",
    readTime: "7 min",
  },
  {
    id: 13,
    title: "Responsive Design",
    description:
      "Design mobile-first and layer on breakpoints so layouts hold up on every screen size.",
    category: "Styling",
    level: "Intermediate",
    readTime: "8 min",
  },
  {
    id: 14,
    title: "Dark Mode",
    description:
      "Ship a theme toggle that respects the system preference and persists the user's choice.",
    category: "Styling",
    level: "Intermediate",
    readTime: "6 min",
  },
  {
    id: 15,
    title: "Context API",
    description:
      "Share state across the tree without prop drilling, and know when context is the wrong tool.",
    category: "Advanced",
    level: "Advanced",
    readTime: "11 min",
  },
  {
    id: 16,
    title: "Custom Hooks",
    description:
      "Extract stateful logic into reusable functions and follow the rules of hooks correctly.",
    category: "Advanced",
    level: "Advanced",
    readTime: "12 min",
  },
  {
    id: 17,
    title: "Fetching Data",
    description:
      "Call APIs from components, handle loading and error states, and cancel stale requests.",
    category: "Advanced",
    level: "Intermediate",
    readTime: "10 min",
  },
  {
    id: 18,
    title: "Performance",
    description:
      "Find slow renders with the profiler and fix them with memo, useMemo, and useCallback.",
    category: "Advanced",
    level: "Advanced",
    readTime: "14 min",
  },
  {
    id: 19,
    title: "Testing",
    description:
      "Write component tests that assert on what users see rather than on implementation details.",
    category: "Quality",
    level: "Advanced",
    readTime: "13 min",
  },
  {
    id: 20,
    title: "Deployment",
    description:
      "Build for production, configure environment variables, and ship to Vercel or Netlify.",
    category: "Quality",
    level: "Intermediate",
    readTime: "7 min",
  },
];

export const plans = [
  {
    id: 1,
    name: "Starter",
    tagline: "For side projects and learning.",
    monthly: 0,
    yearly: 0,
    featured: false,
    cta: "Start Building",
    features: [
      "1 project",
      "Community support",
      "Basic analytics",
      "1 GB bandwidth",
    ],
  },
  {
    id: 2,
    name: "Pro",
    tagline: "For freelancers shipping real products.",
    monthly: 24,
    yearly: 19,
    featured: true,
    cta: "Choose Pro",
    features: [
      "Unlimited projects",
      "Priority email support",
      "Advanced analytics",
      "100 GB bandwidth",
      "Custom domains",
      "Team collaboration",
    ],
  },
  {
    id: 3,
    name: "Enterprise",
    tagline: "For teams that need control and scale.",
    monthly: 79,
    yearly: 64,
    featured: false,
    cta: "Talk to Sales",
    features: [
      "Everything in Pro",
      "Dedicated support manager",
      "SSO and audit logs",
      "Unlimited bandwidth",
      "99.9% uptime SLA",
    ],
  },
];

export const features = [
  {
    id: 1,
    icon: "Zap",
    title: "Ship in minutes",
    description:
      "Scaffold, build, and deploy without touching a config file. Sensible defaults all the way down.",
  },
  {
    id: 2,
    icon: "Layers",
    title: "Composable by default",
    description:
      "Small pieces that snap together. Swap any layer without rewriting the ones around it.",
  },
  {
    id: 3,
    icon: "ShieldCheck",
    title: "Secure out of the box",
    description:
      "Auth, rate limiting, and audit logging wired up before you write your first route.",
  },
  {
    id: 4,
    icon: "Gauge",
    title: "Fast where it counts",
    description:
      "Edge rendering and smart caching keep response times low as your traffic grows.",
  },
  {
    id: 5,
    icon: "Puzzle",
    title: "Integrations that fit",
    description:
      "Drop in payments, analytics, or email with a single command and no glue code.",
  },
  {
    id: 6,
    icon: "LineChart",
    title: "Insight included",
    description:
      "Track usage, errors, and performance from the same dashboard you deploy from.",
  },
];
