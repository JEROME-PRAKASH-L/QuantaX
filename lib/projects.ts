export type Project = {
  slug: string;
  title: string;
  category: string;
  format: "laptop" | "phone" | "desktop";
  tags: string[];
  summary: string;
  challenge: string;
  approach: string;
  walkthrough: string;
};

// These are fictional design studies. The previews run locally, without client URLs.
export const projects = [
  {
    slug: "forma",
    title: "Forma Studio",
    category: "Websites",
    format: "laptop",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    summary: "An architectural portfolio that gives each space room to breathe.",
    challenge: "An architecture practice needs to show what connects its work without making a compact gallery compete with a coastal home. A uniform grid can flatten those differences.",
    approach: "We gave each building a full-width stage. A small, consistent index keeps the project name, location and position in view as the light and composition change behind it.",
    walkthrough: "Move through the three studies to see how the same layout frames a residence, a gallery and a pavilion.",
  },
  {
    slug: "stride",
    title: "Stride",
    category: "Mobile Applications",
    format: "phone",
    tags: ["Flutter", "Firebase", "Figma"],
    summary: "A pocket-sized running journal for tracking the rhythm of a training week.",
    challenge: "Runners want to compare a recovery jog with a harder session, often with one hand and only a few seconds to spare.",
    approach: "Distance takes the lead, with a pace trace, time and heart rate in fixed positions below it. The date selector lets runners compare sessions without losing their place.",
    walkthrough: "Switch between the three logged runs to compare distance, pace and effort. All activity data is illustrative.",
  },
  {
    slug: "mono",
    title: "Mono Audio",
    category: "E-Commerce",
    format: "desktop",
    tags: ["React", "Shopify", "Three.js"],
    summary: "A product-first storefront for a collection of precision headphones.",
    challenge: "A shopper deciding between finishes needs to see how small changes in material affect the whole product, without opening a separate image gallery.",
    approach: "One large product view holds the headphones at a fixed angle. Changing the finish updates both the lighting on the ear cups and the name of the selected variant.",
    walkthrough: "Try the three finishes in the product configurator. This concept demonstrates product selection only; it does not take orders.",
  },
  {
    slug: "luma",
    title: "Luma",
    category: "AI Solutions",
    format: "laptop",
    tags: ["Python", "React", "PostgreSQL"],
    summary: "A research assistant that turns interview notes into a focused product brief.",
    challenge: "Product teams need to spot patterns across research sessions without losing the connection between a recommendation and the observation behind it.",
    approach: "The interface pairs a specific research question with a short answer and an interview reference. Suggested questions keep the first interaction simple and make follow-up topics easy to find.",
    walkthrough: "Select a question to read a scripted example from a fictional study. The preview does not send data to a model.",
  },
  {
    slug: "relay",
    title: "Relay",
    category: "Enterprise Software",
    format: "desktop",
    tags: ["TypeScript", "Node.js", "AWS"],
    summary: "A logistics workspace that brings shipment volume and delivery health into one view.",
    challenge: "An operations lead needs to distinguish a single busy day from a sustained increase in demand before making staffing decisions.",
    approach: "We linked the headline metrics and volume chart to a single time control. The dashboard keeps absolute shipment counts beside the delivery rate so a change in scale stays visible.",
    walkthrough: "Choose a daily, weekly or monthly window to compare the sample shipment totals, delivery performance and volume trend.",
  },
] satisfies Project[];

export const projectPaths = () => projects.map(({ slug }) => ({ slug }));
