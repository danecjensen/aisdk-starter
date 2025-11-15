import { UIToolInvocation, tool } from 'ai';
import { z } from 'zod';

export const convertToBootstrapTool = tool({
  description: 'Convert scraped page content to Bootstrap-styled HTML',
  inputSchema: z.object({
    url: z.string().describe('The original URL of the page'),
    markdown: z.string().describe('The markdown content from the scraped page'),
    html: z.string().optional().describe('The original HTML content'),
    metadata: z.any().optional().describe('Page metadata'),
    pageIndex: z.number().describe('The index of the page'),
  }),
  async *execute({ url, markdown, html, metadata, pageIndex }: {
    url: string;
    markdown: string;
    html?: string;
    metadata?: any;
    pageIndex: number;
  }) {
    yield {
      state: 'converting' as const,
      message: `Converting page ${pageIndex + 1} to Bootstrap HTML...`
    };

    try {
      // Extract title from metadata or generate from URL
      const title = metadata?.title || url.split('/').pop() || 'Page';

      // Generate filename from URL
      const urlPath = new URL(url).pathname;
      let filename = urlPath === '/' || urlPath === ''
        ? 'index.html'
        : urlPath.replace(/\/$/, '').split('/').pop() || 'page.html';

      if (!filename.endsWith('.html')) {
        filename += '.html';
      }

      // Convert markdown to basic HTML structure
      let content = markdown;

      // Simple markdown to HTML conversion
      // Headers
      content = content.replace(/^### (.*$)/gim, '<h3>$1</h3>');
      content = content.replace(/^## (.*$)/gim, '<h2>$1</h2>');
      content = content.replace(/^# (.*$)/gim, '<h1>$1</h1>');

      // Bold and italic
      content = content.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
      content = content.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      content = content.replace(/\*(.+?)\*/g, '<em>$1</em>');

      // Links
      content = content.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

      // Lists
      content = content.replace(/^\* (.+)$/gim, '<li>$1</li>');
      content = content.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

      // Paragraphs
      content = content.split('\n\n').map(p => {
        if (!p.startsWith('<') && p.trim()) {
          return `<p>${p}</p>`;
        }
        return p;
      }).join('\n');

      // Create Bootstrap HTML template
      const bootstrapHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container">
            <a class="navbar-brand" href="index.html">${metadata?.siteName || 'Website'}</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="container my-5">
        <div class="row">
            <div class="col-lg-12">
                ${content}
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-light py-4 mt-5">
        <div class="container">
            <p class="text-center text-muted mb-0">&copy; ${new Date().getFullYear()} ${metadata?.siteName || 'Website'}. All rights reserved.</p>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`;

      yield {
        state: 'ready' as const,
        filename,
        html: bootstrapHTML,
        title,
        pageIndex,
        message: `Successfully converted page ${pageIndex + 1} to Bootstrap HTML`,
      };
    } catch (error) {
      yield {
        state: 'error' as const,
        message: `Error converting page: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
});

export type ConvertToBootstrapUIToolInvocation = UIToolInvocation<typeof convertToBootstrapTool>;
