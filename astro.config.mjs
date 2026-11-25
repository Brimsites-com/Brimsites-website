import { defineConfig, fontProviders } from "astro/config";
import brim from "@brimsites/brimjs";

export default defineConfig({
  // The public address of the site: canonical tags and the sitemap use it.
  site: process.env.SITE_URL ?? "https://brimsites.com",
  devToolbar: { enabled: false },
  integrations: [
    brim({
      identity: {
        name: "Brimsites",
        titleTemplate: "%s — Brimsites",
        description:
          "The official hosting platform for Brim.js: connect a repository or drop a folder, and the site runs in a container of its own, behind a CDN, editable by its owner.",
        themeColor: "#f2471a",
        favicon: "/favicon.svg",
      },
      brandColors: {
        Gold: "#ff923a",
        Orange: "#ff6928",
        Vermilion: "#ff4629",
        Red: "#ff2f3b",
        Ink: "#141416",
        Paper: "#ffffff",
      },
    }),
  ],
  // Downloaded at build time and served by the site itself, with metric-matched fallbacks.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Geist",
      cssVariable: "--font-geist",
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Stack Sans Notch",
      cssVariable: "--font-notch",
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "Menlo", "monospace"],
    },
  ],
});
