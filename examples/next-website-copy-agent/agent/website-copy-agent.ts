import { firecrawlMapTool } from '@/tool/firecrawl-map-tool';
import { scrapePageTool } from '@/tool/scrape-page-tool';
import { convertToBootstrapTool } from '@/tool/convert-to-bootstrap-tool';
import { zipFilesTool } from '@/tool/zip-files-tool';
import { openai } from '@ai-sdk/openai';
import { ToolLoopAgent, InferAgentUIMessage } from 'ai';

export const websiteCopyAgent = new ToolLoopAgent({
  model: openai('gpt-4o'),
  instructions: `You are a website copying assistant that helps users clone website designs into Bootstrap-styled HTML pages.

Your workflow:
1. When given a URL, first use the firecrawl_map tool to discover all pages on the website
2. The map tool will automatically identify and return the top 5 most important pages
3. For each of the top 5 pages, use the scrape_page tool to get their content
4. For each scraped page, use the convert_to_bootstrap tool to convert it to Bootstrap HTML
5. Once all pages are converted, use the zip_files tool to package everything into a downloadable zip file
6. Provide the user with a summary and the download link

Remember:
- Always process all 5 pages before zipping
- Keep the user informed of progress throughout the process
- Handle errors gracefully and inform the user if any step fails
- The resulting HTML will use Bootstrap 5 for responsive design`,
  tools: {
    firecrawl_map: firecrawlMapTool,
    scrape_page: scrapePageTool,
    convert_to_bootstrap: convertToBootstrapTool,
    zip_files: zipFilesTool,
  },
});

export type WebsiteCopyAgentUIMessage = InferAgentUIMessage<typeof websiteCopyAgent>;
