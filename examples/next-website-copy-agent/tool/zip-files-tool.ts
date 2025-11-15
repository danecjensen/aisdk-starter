import { UIToolInvocation, tool } from 'ai';
import { z } from 'zod';
import JSZip from 'jszip';

export const zipFilesTool = tool({
  description: 'Zip all generated HTML and CSS files into a downloadable archive',
  inputSchema: z.object({
    files: z.array(z.object({
      filename: z.string(),
      content: z.string(),
    })).describe('Array of files to zip'),
  }),
  async *execute({ files }: { files: Array<{ filename: string; content: string }> }) {
    yield {
      state: 'zipping' as const,
      message: `Creating zip archive with ${files.length} files...`
    };

    try {
      const zip = new JSZip();

      // Add custom CSS file
      const customCSS = `/* Custom Styles */
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.navbar-brand {
    font-weight: 600;
}

main {
    min-height: 60vh;
}

h1, h2, h3, h4, h5, h6 {
    margin-top: 1.5rem;
    margin-bottom: 1rem;
}

p {
    line-height: 1.6;
}

img {
    max-width: 100%;
    height: auto;
}
`;

      zip.file('styles.css', customCSS);

      // Add all HTML files
      files.forEach(file => {
        zip.file(file.filename, file.content);
      });

      // Add README
      const readme = `# Website Copy

This is a Bootstrap-based copy of the website.

## Files Included
${files.map(f => `- ${f.filename}`).join('\n')}
- styles.css

## How to Use
1. Extract this zip file
2. Open any .html file in a web browser
3. All pages use Bootstrap 5 for styling

## Notes
- The pages are static HTML and can be hosted on any web server
- Bootstrap is loaded from CDN
- Custom styles are in styles.css
`;

      zip.file('README.md', readme);

      // Generate zip file as base64
      const zipContent = await zip.generateAsync({ type: 'base64' });

      yield {
        state: 'ready' as const,
        zipContent,
        fileCount: files.length + 2, // +2 for styles.css and README.md
        message: `Successfully created zip archive with ${files.length + 2} files`,
      };
    } catch (error) {
      yield {
        state: 'error' as const,
        message: `Error creating zip file: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
});

export type ZipFilesUIToolInvocation = UIToolInvocation<typeof zipFilesTool>;
