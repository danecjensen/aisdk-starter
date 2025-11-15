# Website Copy Agent

A Next.js application that uses the Vercel AI SDK and Firecrawl API to automatically copy website designs and convert them into Bootstrap-styled HTML pages.

## Features

- **Automatic Website Mapping**: Uses Firecrawl to discover all pages on a website
- **Smart Page Selection**: Automatically identifies and selects the top 5 most important pages
- **Content Scraping**: Extracts content from each page using Firecrawl's powerful scraping engine
- **Bootstrap Conversion**: Converts scraped content into clean, responsive Bootstrap 5 HTML
- **One-Click Download**: Packages all generated files into a downloadable ZIP archive

## How It Works

1. **Map Website**: Enter a URL and the agent maps the entire website
2. **Select Pages**: Automatically identifies top 5 pages (home, about, contact, etc.)
3. **Scrape Content**: Uses Firecrawl to extract content from each page
4. **Convert to Bootstrap**: Transforms content into Bootstrap 5 styled HTML
5. **Generate ZIP**: Creates a downloadable package with all files

## Prerequisites

- Node.js 18+ or pnpm
- OpenAI API key (for GPT-4)
- Firecrawl API key (get one at [firecrawl.dev](https://firecrawl.dev))

## Getting Started

1. Clone this repository

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env.local` file with your API keys:
```env
OPENAI_API_KEY=your_openai_api_key
FIRECRAWL_API_KEY=your_firecrawl_api_key
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

1. Enter a website URL in the input field (e.g., `https://example.com`)
2. Click "Copy Website"
3. Watch as the agent:
   - Maps the website
   - Scrapes the top 5 pages
   - Converts content to Bootstrap HTML
   - Creates a ZIP file
4. Download the ZIP file and extract it
5. Open any `.html` file in a browser to view your copied website

## Project Structure

```
next-website-copy-agent/
├── agent/
│   └── website-copy-agent.ts    # Main agent configuration
├── tool/
│   ├── firecrawl-map-tool.ts    # Website mapping tool
│   ├── scrape-page-tool.ts      # Page scraping tool
│   ├── convert-to-bootstrap-tool.ts  # HTML conversion tool
│   └── zip-files-tool.ts        # File zipping tool
├── component/
│   ├── chat-input.tsx           # Input component
│   └── tool/                    # Tool UI components
│       ├── firecrawl-map-view.tsx
│       ├── scrape-page-view.tsx
│       ├── convert-to-bootstrap-view.tsx
│       └── zip-files-view.tsx
├── app/
│   ├── api/chat/route.ts        # API route for agent
│   ├── layout.tsx               # App layout
│   ├── page.tsx                 # Main page
│   └── globals.css              # Global styles
└── README.md
```

## Technologies Used

- **[Vercel AI SDK](https://sdk.vercel.ai/)**: Agent framework and tool system
- **[Firecrawl](https://firecrawl.dev)**: Web scraping and content extraction
- **[Next.js 15](https://nextjs.org/)**: React framework
- **[Bootstrap 5](https://getbootstrap.com/)**: CSS framework for generated pages
- **[JSZip](https://stuk.github.io/jszip/)**: ZIP file generation
- **[Tailwind CSS](https://tailwindcss.com/)**: Styling for the app interface

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for GPT-4 | Yes |
| `FIRECRAWL_API_KEY` | Firecrawl API key for web scraping | Yes |

## Limitations

- Only processes the top 5 pages of a website
- Generated HTML is basic and may need manual refinement
- Does not copy images or other assets (links to original sources)
- Best suited for content-focused websites

## Future Enhancements

- Download and include images and assets
- Support for more CSS frameworks (Tailwind, Material UI, etc.)
- Customizable page selection criteria
- Better handling of dynamic content and JavaScript-heavy sites
- Preview generated pages before downloading

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
