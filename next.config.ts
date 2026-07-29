import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // Görseller zaten 2400px'e optimize edildi (~600KB). Next'in webp/avif
  // dönüşümü bu JPG'lerde bozuk çıktığı için ham servis ediyoruz.
  images: { unoptimized: true },
};

export default nextConfig;
