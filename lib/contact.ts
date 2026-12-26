/** Public contact details are inlined by Next at build time. */
function externalUrl(value?: string) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@quntax.com",
  whatsapp: /^[1-9]\d{6,14}$/.test(number)
    ? `https://wa.me/${number}?text=Hi%20QuntaX%2C%20I%27d%20like%20to%20discuss%20a%20project.`
    : "",
  booking: externalUrl(process.env.NEXT_PUBLIC_CONSULTATION_URL),
  socials: [
    { name: "LinkedIn", href: externalUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { name: "Instagram", href: externalUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
    { name: "GitHub", href: externalUrl(process.env.NEXT_PUBLIC_GITHUB_URL) },
    { name: "X", href: externalUrl(process.env.NEXT_PUBLIC_X_URL) },
  ].filter(({ href }) => href),
};

export const budgets = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Let’s discuss",
];

export type InquiryType = "project" | "consultation" | "whatsapp";
