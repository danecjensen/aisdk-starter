import { UIToolInvocation, tool } from 'ai';
import { z } from 'zod';
import FirecrawlApp from '@mendable/firecrawl-js';

export const firecrawlMapTool = tool({
  description: 'Map a website to discover all pages and their metadata using Firecrawl API',
  inputSchema: z.object({
    url: z.string().url().describe('The URL of the website to map'),
  }),
  async *execute({ url }: { url: string }) {
    yield {
      state: 'mapping' as const,
      message: `Mapping website: ${url}...`
    };

    if (!process.env.FIRECRAWL_API_KEY) {
      yield {
        state: 'error' as const,
        message: 'FIRECRAWL_API_KEY is not set in environment variables',
      };
      return;
    }

    try {
      const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY });

      // Map the website to get all pages
      const mapResult = await app.mapUrl(url, {
        search: '',
        ignoreSitemap: false,
        includeSubdomains: false,
        limit: 100,
      });

      if (!mapResult.success || !mapResult.links) {
        yield {
          state: 'error' as const,
          message: 'Failed to map website',
        };
        return;
      }

      // Get top 5 most important pages (usually index and main navigation pages)
      // Prioritize: homepage, about, contact, services, products, etc.
      const importantKeywords = ['index', 'home', 'about', 'contact', 'services', 'products', 'pricing'];
      const scoredPages = mapResult.links.map((link: string) => {
        const lowerLink = link.toLowerCase();
        let score = 0;

        // Homepage gets highest priority
        if (lowerLink === url || lowerLink === url + '/' || lowerLink.endsWith('/index.html')) {
          score += 100;
        }

        // Score based on keywords
        importantKeywords.forEach((keyword, index) => {
          if (lowerLink.includes(keyword)) {
            score += (importantKeywords.length - index) * 10;
          }
        });

        // Prefer shorter URLs (usually main pages)
        const pathLength = lowerLink.replace(url, '').split('/').filter(p => p).length;
        score += Math.max(0, 10 - pathLength * 2);

        return { url: link, score };
      });

      // Sort by score and take top 5
      const topPages = scoredPages
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(p => p.url);

      yield {
        state: 'ready' as const,
        totalPages: mapResult.links.length,
        topPages,
        message: `Found ${mapResult.links.length} pages, selected top 5 for copying`,
      };
    } catch (error) {
      yield {
        state: 'error' as const,
        message: `Error mapping website: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
});

export type FirecrawlMapUIToolInvocation = UIToolInvocation<typeof firecrawlMapTool>;
