export async function GET() {
    const pages = [
      { loc: "https://sonu-portfolio-webdev.vercel.app/", priority: "1.00" },
      { loc: "https://sonu-portfolio-webdev.vercel.app/feedback", priority: "0.80" },
    ];
  
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${pages
        .map(
          (page) => `
        <url>
          <loc>${page.loc}</loc>
          <lastmod>${new Date().toISOString()}</lastmod>
          <priority>${page.priority}</priority>
        </url>
      `
        )
        .join("")}
    </urlset>`;
  
    return new Response(sitemap, {
      headers: { "Content-Type": "application/xml" },
    });
  }
  