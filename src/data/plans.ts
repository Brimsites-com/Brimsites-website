/**
 * The Brimsites plans, as the platform sells them (brim-platform api/src/brimjs/plans.ts): EUR, per site, per month.
 * Each plan's name, price and lines are Brim elements on the page, so the owner can change the words in the editor;
 * these are their starting values.
 *
 * `ids` are the nodeIds of those elements. A text that changed got a new nodeId (the old one keeps whatever the
 * owner saved under it); a text that stayed kept its own. "Personal" is the plan the platform still calls `starter`, "Growth" the one it calls `pro`.
 */
export interface Plan {
  key: string;
  ids: { name: string; price: string; blurb: string; cta: string; feature: string };
  name: string;
  price: string;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    key: "free",
    ids: { name: "plan-free-name", price: "plan-free-price", blurb: "plan-free-for", cta: "plan-free-cta", feature: "plan-free-line" },
    name: "Free",
    price: "0",
    blurb: "For building a site and trying it out.",
    features: [
      "Sleeps when you're not editing",
      "Visitors see a preview only while it is awake",
      "A brimsites.com address",
      "200 MB of video",
      "As many free sites as you like",
      "2 GB of disk",
    ],
    cta: "Start for free",
  },
  {
    key: "starter",
    ids: { name: "plan-personal-name", price: "plan-starter-price", blurb: "plan-site-for", cta: "plan-personal-cta", feature: "plan-site-line" },
    name: "Personal",
    price: "9",
    blurb: "For a live site on your own domain.",
    features: [
      "Always on",
      "Your own domain, free HTTPS",
      "About 50,000 visits a month",
      "Daily backups",
      "Team members",
      "Forms and MCP",
      "1 GB of video",
      "5 GB of disk",
    ],
    cta: "Choose Personal",
  },
  {
    key: "pro",
    ids: { name: "plan-growth-name", price: "plan-pro-price", blurb: "plan-pro-for", cta: "plan-growth-cta", feature: "plan-growth-line" },
    name: "Growth",
    price: "19",
    blurb: "For busy sites.",
    features: [
      "Everything in Personal",
      "About 250,000 visits a month",
      "More power: 1 GB of memory",
      "10 GB of video",
      "10 GB of disk",
    ],
    cta: "Choose Growth",
    featured: true,
  },
  {
    key: "business",
    ids: { name: "plan-business-name", price: "plan-business-price", blurb: "plan-business-for", cta: "plan-business-cta", feature: "plan-business-feature" },
    name: "Business",
    price: "49",
    blurb: "For high traffic and shops.",
    features: [
      "Everything in Growth",
      "About 1,000,000 visits a month",
      "2 server locations included",
      "50 GB of video",
      "Priority support",
      "20 GB of disk",
    ],
    cta: "Choose Business",
  },
];

/** The promise every plan is sold with, in the platform's own words (its Plan tab and Terms say the same). */
export const noSurprises =
  "No surprise bills. Your price never changes on its own. If your site keeps growing past its plan, we'll email you and suggest the next one — we never charge extra without asking, and we never take a site offline for being popular.";
