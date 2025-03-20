export function GET() {
    return new Response(
      `User-agent: *
  Allow: /
  Disallow: /admin
  Disallow: /private
  
  Sitemap: https://sonu-portfolio-webdev.vercel.app/sitemap.xml
  `,
      { headers: { "Content-Type": "text/plain" } }
    );
  }
  