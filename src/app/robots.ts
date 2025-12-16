import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://canary-drones.com';
  
  // Determine if this is the production build
  // Cloudflare Pages uses CF_PAGES_BRANCH to indicate the current branch
  const isProduction = process.env.CF_PAGES_BRANCH === 'main';

  return {
    rules: {
      userAgent: '*',
      allow: isProduction ? '/' : undefined,
      disallow: isProduction ? undefined : '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
