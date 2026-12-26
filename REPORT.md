# QuntaX website project report

[Open the website](https://jerome-prakash-l.github.io/QuantaX/) · [Open the full application](https://quntax.vercel.app/)

The site helps prospective clients explore software and video services, test sample products and send a brief with their chosen service preselected.

## Website scope

| Area | Pages | Visitor experience |
| --- | ---: | --- |
| Home | 1 | Rotate the 3D X, switch finishes, explore seven delivery stages and inspect 14 technologies |
| Services | 10 | Review deliverables and FAQs. The video editing demo lets visitors scrub three shots, change colors and switch formats |
| Portfolio | 10 | Browse five concept case studies and their interactive previews |
| Legal | 2 | Read the privacy policy and terms |

## Implementation

Next.js and TypeScript generate 23 pages. Three.js and React Three Fiber render the hero. CSS and Canvas handle service models and timeline graphics. Reduced-motion preferences and a fallback for browsers without WebGL keep navigation usable.

GitHub Pages hosts the static build. Both sites use the Vercel inquiry API. It validates project, consultation and WhatsApp requests and saves them to private Blob storage. A configured HTTPS webhook takes priority. Local development defaults to .data/inquiries.jsonl.

## Verification and handover

TypeScript and the production and static builds passed locally. The static route check covered all 23 pages. The API accepted a preflight from the Pages origin and denied an unrelated origin.

Before marketing the site, replace concept projects and sample testimonials with approved material, verify the contact email and configure official social, scheduling and WhatsApp links. Stored inquiries require manual follow-up unless a webhook handles notifications.
