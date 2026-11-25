import type { NavItem } from "@brimsites/brimjs";

export const SITE_NAME = "Brimsites";

/** The starting navigation. Once the owner renames or reorders links in the editor, their version is used. */
export const pages: NavItem[] = [
  { label: "What you get", href: "/#inside" },
  { label: "Speed", href: "/#speed" },
  { label: "Deploys", href: "/#deploys" },
  { label: "Domains", href: "/#domains" },
  { label: "Questions", href: "/#questions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];
