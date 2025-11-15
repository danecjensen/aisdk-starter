import './globals.css';

export const metadata = {
  title: 'Website Copy Agent - AI SDK Example',
  description: 'Copy website designs into Bootstrap-styled HTML using Firecrawl and AI SDK.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
