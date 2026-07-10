import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.VITE_SITE_URL || (productionHost ? `https://${productionHost}` : "https://yourcompany.com");

export default defineConfig({
  plugins: [
    react(),
    {
      name: "inject-production-site-url",
      transformIndexHtml(html) {
        return html.replaceAll("https://yourcompany.com", siteUrl.replace(/\/$/, ""));
      },
    },
  ],
});
