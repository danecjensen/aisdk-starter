import type { ScrapePageUIToolInvocation } from '@/tool/scrape-page-tool';

export default function ScrapePageView({
  invocation,
}: {
  invocation: ScrapePageUIToolInvocation;
}) {
  switch (invocation.state) {
    case 'input-available':
      return (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 my-2">
          <div className="flex items-center gap-2">
            <div className="animate-spin h-3 w-3 border-2 border-purple-600 border-t-transparent rounded-full"></div>
            <span className="text-purple-700 text-sm">
              Scraping page {(invocation.input.pageIndex || 0) + 1}/{invocation.input.totalPages || 1}...
            </span>
          </div>
        </div>
      );

    case 'output-available':
      if (invocation.output.state === 'error') {
        return (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 my-2">
            <div className="text-red-600 text-sm">{invocation.output.message}</div>
          </div>
        );
      }

      if (invocation.output.state === 'ready') {
        return (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 my-2">
            <div className="text-green-700 text-sm">✓ {invocation.output.message}</div>
          </div>
        );
      }

      return (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 my-2">
          <div className="text-purple-700 text-sm">{invocation.output.message}</div>
        </div>
      );

    case 'output-error':
      return (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 my-2">
          <div className="text-red-600 text-sm">{invocation.errorText}</div>
        </div>
      );
  }
}
