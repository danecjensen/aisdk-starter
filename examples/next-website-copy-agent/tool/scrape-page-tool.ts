import { UIToolInvocation, tool } from 'ai';
import { z } from 'zod';
import FirecrawlApp from '@mendable/firecrawl-js';

export const scrapePageTool = tool({
  description: 'Scrape a specific page using Firecrawl and get its content',
  inputSchema: z.object({
    url: z.string().url().describe('The URL of the page to scrape'),
    pageIndex: z.number().optional().describe('The index of the page being scraped (for progress tracking)'),
    totalPages: z.number().optional().describe('Total number of pages to scrape'),
  }),
  async *execute({ url, pageIndex = 0, totalPages = 1 }: { url: string; pageIndex?: number; totalPages?: number }) {
    yield {
      state: 'scraping' as const,
      message: `Scraping page ${pageIndex + 1}/${totalPages}: ${url}...`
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

      const scrapeResult = await app.scrapeUrl(url, {
        formats: ['markdown', 'html'],
        onlyMainContent: true,
        waitFor: 1000,
      });

      if (!scrapeResult.success) {
        yield {
          state: 'error' as const,
          message: `Failed to scrape page: ${url}`,
        };
        return;
      }

      yield {
        state: 'ready' as const,
        url,
        pageIndex,
        markdown: scrapeResult.markdown || '',
        html: scrapeResult.html || '',
        metadata: scrapeResult.metadata || {},
        message: `Successfully scraped page ${pageIndex + 1}/${totalPages}`,
      };
    } catch (error) {
      yield {
        state: 'error' as const,
        message: `Error scraping page: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
});

export type ScrapePageUIToolInvocation = UIToolInvocation<typeof scrapePageTool>;
