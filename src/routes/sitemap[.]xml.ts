import { createFileRoute } from "@tanstack/react-router";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://alexey-deutsch.ru/</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/shkola-i-vuz</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/pereezd-v-es</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/kitayskiy-yazyk</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/zachem-uchit-angliyskiy-i-nemetskiy</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/zachem-uchit-kitayskiy-yazyk</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/zametki</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/zametki/tayvanskiy-kitayskiy</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/zametki/avstriyskiy-nemeckiy</loc>
  </url>
  <url>
    <loc>https://alexey-deutsch.ru/zametki/delo-ne-v-angliyskom</loc>
  </url>
</urlset>`;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap, {
          headers: {
            "Content-Type": "application/xml",
          },
        }),
    },
  },
});



