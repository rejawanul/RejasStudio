import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://rejastudio.com/" },
    { url: "https://rejastudio.com/athlete-player-recruitment" },
    { url: "https://rejastudio.com/content-creators" },
  ];
}
