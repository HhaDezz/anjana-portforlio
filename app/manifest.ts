import type { MetadataRoute } from "next";
import { site } from "./data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | ${site.role}`,
    short_name: "Anjana",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0e1a2b",
    theme_color: "#0e1a2b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
