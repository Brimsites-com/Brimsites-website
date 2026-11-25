import { defineSiteSettings } from "@brimsites/brimjs";

/** Facts about Brimsites that the owner changes in Site Settings, never constants in the code. */
export const siteSettings = defineSiteSettings({
  fields: [
    { name: "email", label: "Contact email", type: "email", group: "Contact", default: "contact@brimsites.com" },
    { name: "dashboard", label: "Dashboard address", type: "url", group: "Links", default: "https://dashboard.brimsites.com" },
    { name: "brimjs", label: "Brim.js website", type: "url", group: "Links", default: "https://brimjs.brimsites.com" },
    { name: "github", label: "Brim.js on GitHub", type: "url", group: "Links", default: "https://github.com/Brimsites-com/brimjs" },
  ],
});
