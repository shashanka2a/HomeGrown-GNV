export default function sitemap() {
  const base = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://homegrown-gnv.example.com");
  return [
    {
      url: new URL("/", base).toString(),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  ];
}
