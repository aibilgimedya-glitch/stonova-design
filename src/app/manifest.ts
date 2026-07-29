import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Stonova Design",
    short_name: "Stonova",
    description:
      "El dökümü beton mobilya, saksı, lavabo ve mimari paneller — dış mekanda sessiz lüks.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f0e9",
    theme_color: "#f3f0e9",
    lang: "tr",
    icons: [
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
