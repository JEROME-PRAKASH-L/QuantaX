export type Service = {
  name: string;
  slug: string;
  art: "browser" | "phone" | "cubes" | "network" | "layers" | "bag" | "cloud" | "growth" | "gears" | "film";
  color: string;
  /** Spans the full services grid with a wide, interactive stage. */
  featured?: boolean;
  highlights?: string[];
  summary: string;
  introduction: string;
  deliverables: [string, string][];
  questions: [string, string][];
};

export const services: Service[] = [
  {
    name: "Website Development",
    slug: "website-development",
    art: "browser",
    color: "#4979ff",
    summary: "Fast, accessible websites built around the way your customers search and buy.",
    introduction: "Whether it’s a new brand launch or a rebuild of an established site, we connect content, design and engineering so visitors can find what they need and take the next step.",
    deliverables: [
      ["Content architecture", "We map search intent and customer journeys to a sitemap, page templates and a content model your editors can maintain."],
      ["Responsive development", "We turn the approved designs into reusable components, with semantic markup, keyboard navigation and media optimized for smaller screens."],
      ["Migration and launch", "We test critical paths, map redirects, configure analytics and hand over a publishing guide for your team."],
    ],
    questions: [
      ["Can you keep our current CMS?", "Yes, when its APIs and editing tools fit the project. We review the existing setup before recommending a rebuild or migration."],
      ["What about our existing search traffic?", "We inventory important URLs and metadata, preserve useful page addresses, test redirects and monitor indexing after the move. Search rankings can still fluctuate."],
    ],
  },
  {
    name: "Mobile App Development",
    slug: "mobile-app-development",
    art: "phone",
    color: "#8863fb",
    summary: "Native and cross-platform apps that feel at home on iOS and Android.",
    introduction: "We design for the moments when customers reach for their phones. From a first interactive prototype to app store submission, we build around the gestures, devices and network conditions they actually use.",
    deliverables: [
      ["Platform strategy", "We identify the device features, offline requirements and performance targets that determine whether to build native or share code across platforms."],
      ["App and API engineering", "We implement responsive screens, authentication and data synchronization, checking behavior on physical devices as we go."],
      ["Release package", "We prepare signed builds, beta distribution, crash reporting and store submission materials under your developer accounts."],
    ],
    questions: [
      ["Can we launch on one platform first?", "Yes. We can scope an iOS or Android release first and preserve shared backend contracts for a later rollout."],
      ["Can an app work without a connection?", "For selected tasks, yes. We design local storage, retry behavior and conflict rules around which data can safely live on the device."],
    ],
  },
  {
    name: "Custom Software Development",
    slug: "custom-software-development",
    art: "cubes",
    color: "#2eafff",
    summary: "Business platforms and internal tools tailored to your operations.",
    introduction: "When off-the-shelf tools leave gaps, we build software around the work your teams do every day. We connect existing systems and replace fragile manual handoffs with clear, traceable workflows.",
    deliverables: [
      ["Workflow blueprint", "We document roles, approvals and exceptions with the people using the system, then agree on the smallest release that solves a real bottleneck."],
      ["Application and integrations", "We build role-specific dashboards, APIs and data pipelines with access controls, audit trails and clear error handling."],
      ["Rollout and training", "We validate migrated records, pilot with a small team and provide operating documentation before a wider rollout."],
    ],
    questions: [
      ["Can you connect our existing ERP or CRM?", "We start by reviewing available APIs, export formats and access restrictions. If a direct connection isn’t practical, we’ll outline alternatives and trade-offs."],
      ["Can we add modules over time?", "Yes. We define boundaries between functions and stable data contracts so new workflows can be added without replacing the whole application."],
    ],
  },
  {
    name: "AI & Automation",
    slug: "ai-and-automation",
    art: "network",
    color: "#796bff",
    summary: "Intelligent assistants and automated workflows for repetitive, complex tasks.",
    introduction: "We identify where an intelligent system can save time, and where a simple rule is more reliable. Then we test with representative examples and keep people in control of consequential decisions.",
    deliverables: [
      ["Opportunity assessment", "We map a workflow, measure its current cost and define success criteria for a small pilot, including the errors it must avoid."],
      ["Prototype and evaluation", "We connect approved data sources and test extraction, retrieval or generation against a reference set of real tasks."],
      ["Controlled rollout", "We add permissions, review queues, usage limits and monitoring so your team can inspect results and intervene when needed."],
    ],
    questions: [
      ["Do we need to train our own model?", "Often, no. We first test existing models, retrieval from approved documents and conventional automation before considering custom training."],
      ["How do you handle private data?", "We map what each provider receives, minimize sensitive inputs and agree on retention, access and hosting constraints before connecting production data."],
    ],
  },
  {
    name: "UI/UX Design",
    slug: "ui-ux-design",
    art: "layers",
    color: "#438fff",
    summary: "Research, prototypes and design systems for intuitive digital products.",
    introduction: "We turn complicated tasks into interfaces people can learn quickly. Interactive prototypes let your team test the important decisions before investing in development.",
    deliverables: [
      ["Experience audit", "We review existing screens, user feedback and funnel data to identify where customers hesitate, abandon a task or ask for help."],
      ["Flows and prototypes", "We explore key journeys in wireframes and then test a high-fidelity prototype, including loading, empty and error states."],
      ["Design system", "We deliver reusable Figma components, tokens, responsive layouts and interaction notes, with a walkthrough for your engineers."],
    ],
    questions: [
      ["Can you work within our brand guidelines?", "Yes. We translate existing type, colors and visual rules into accessible interface patterns, flagging gaps such as missing states or low contrast."],
      ["Can our own team build the designs?", "Yes. We can deliver design only, join implementation reviews or take on engineering as well. The handoff scope is agreed at the start."],
    ],
  },
  {
    name: "E-Commerce Development",
    slug: "e-commerce-development",
    art: "bag",
    color: "#9868fb",
    summary: "Digital storefronts with smooth checkout and connected inventory.",
    introduction: "We build stores that make it easy to discover products and complete a purchase. Behind the storefront, we connect payments, inventory and fulfillment to the tools your team relies on.",
    deliverables: [
      ["Storefront design", "We shape collection navigation, product pages, search and filters around your catalog and the questions buyers ask before ordering."],
      ["Commerce integrations", "We configure payment providers, tax and shipping rules, and connect stock and order updates to your operations systems."],
      ["Checkout verification", "We test successful and declined payments, refunds and order notifications in a sandbox, then prepare analytics and launch checks."],
    ],
    questions: [
      ["Do we need a custom commerce platform?", "Usually not. We compare hosted platforms with a custom storefront based on your catalog complexity, integrations and operating costs."],
      ["Can you migrate an existing shop?", "Yes. We review product variants, customer permissions, order history and URL mappings, then reconcile a test import before switching over."],
    ],
  },
  {
    name: "Cloud Solutions",
    slug: "cloud-solutions",
    art: "cloud",
    color: "#2dbaff",
    summary: "Resilient cloud infrastructure with predictable deployment workflows.",
    introduction: "We help teams move applications to the cloud or make their current environment easier to operate. Architecture decisions start with the availability, data residency and cost requirements of your product.",
    deliverables: [
      ["Infrastructure review", "We inventory services, network dependencies and spending, then prioritize changes by operational risk and expected impact."],
      ["Automated environments", "We define infrastructure as code, configure least-privilege access and build repeatable release pipelines with rollback steps."],
      ["Operational readiness", "We configure metrics and alerts, test restore procedures and document incident response and cost controls."],
    ],
    questions: [
      ["Can you migrate a live application?", "We plan staged cutovers, data synchronization and rollback checkpoints. Any expected downtime is identified and scheduled before the move."],
      ["Can you help control monthly costs?", "Yes. We look for idle resources, review capacity and retention settings, and set budget alerts. Savings depend on your workloads."],
    ],
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    art: "growth",
    color: "#517bff",
    summary: "Search, campaigns and conversion experiments grounded in measurable goals.",
    introduction: "We connect acquisition channels to the actions that matter to your business. We start with reliable measurement, then test messaging and landing pages against qualified leads or purchases.",
    deliverables: [
      ["Channel strategy", "We assess audiences, current traffic and acquisition costs to choose a focused mix of organic search, paid campaigns and content."],
      ["Campaign production", "We create landing pages, ad variants and tracking plans with consent-aware measurement and consistent attribution."],
      ["Experiment reporting", "We review performance against your baseline, document what changed and decide which experiments deserve more budget."],
    ],
    questions: [
      ["Is ad spend included in project fees?", "Media budgets and service fees are scoped separately, so you can see exactly what goes to each platform and control spending limits."],
      ["How do you measure results?", "We agree on an outcome such as qualified enquiries or completed orders. Channel metrics are used to explain changes, not as a substitute for business results."],
    ],
  },
  {
    name: "Maintenance & Support",
    slug: "maintenance-and-support",
    art: "gears",
    color: "#8b79ff",
    summary: "Monitoring, updates and ongoing engineering for products already in use.",
    introduction: "We keep live products healthy while your team focuses on customers. A support plan defines how issues are reported, who responds and how improvements reach production safely.",
    deliverables: [
      ["Technical onboarding", "We review the codebase, hosting, dependencies and backup procedures, then establish a baseline of known issues and priorities."],
      ["Monitoring and response", "We set up actionable alerts, escalation paths and a triage process matched to the impact of each issue."],
      ["Ongoing releases", "We test dependency updates, resolve defects and deliver planned improvements with release notes and rollback guidance."],
    ],
    questions: [
      ["Will you support software built by another team?", "Yes, subject to a technical review. We’ll need authorized access to the source, infrastructure and available documentation to establish a safe handover."],
      ["What response time can we expect?", "Support hours, severity levels and response targets are agreed in your service plan. We size coverage to the impact of downtime on your business."],
    ],
  },
  {
    name: "Video Editing",
    slug: "video-editing",
    art: "film",
    color: "#ff4f8b",
    featured: true,
    highlights: ["Reels & shorts", "Product films", "Motion graphics", "Color grading", "Sound design"],
    summary: "We turn raw footage into product demos, launch films and social clips with custom motion graphics, color grading and sound design.",
    introduction: "From a 15-second reel to a full product film, we shape raw footage into a clear story. Pacing, sound, color and motion are cut for the place people will actually watch, whether that’s a landing page, a social feed or a pitch.",
    deliverables: [
      ["Story and edit", "We review your brief, script or footage, assemble a rough cut around the key message and refine the pacing with your feedback at agreed review points."],
      ["Motion, color and sound", "We add animated titles, UI walkthroughs and product callouts, grade footage for a consistent look, and mix music, voice and effects to clean, balanced levels."],
      ["Platform-ready delivery", "We export cut-downs and aspect ratios for your website, YouTube, Reels, TikTok and LinkedIn, with captions, thumbnails and compressed files that load fast."],
    ],
    questions: [
      ["Can you work with footage we’ve already shot?", "Yes. We edit phone, camera and screen recordings. After a footage review we’ll tell you what’s usable and whether extra shots, stock or animation would strengthen the story."],
      ["How many revision rounds are included?", "Review rounds are agreed in the project scope. Most edits include a rough-cut and a fine-cut review, with time-coded comments to keep feedback precise."],
    ],
  },
];
