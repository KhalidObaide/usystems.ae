import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Lets visitors add the site to their phone's home screen with the brand icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.brandName,
    short_name: site.brandName,
    start_url: "/",
    display: "browser",
    background_color: "#f6f2e9",
    theme_color: "#16202c",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
