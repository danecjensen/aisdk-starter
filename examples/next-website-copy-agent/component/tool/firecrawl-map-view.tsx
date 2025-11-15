import type { FirecrawlMapUIToolInvocation } from '@/tool/firecrawl-map-tool';

export default function FirecrawlMapView({
  invocation,
}: {
  invocation: FirecrawlMapUIToolInvocation;
}) {
  switch (invocation.state) {
    case 'input-streaming':
      return <pre className="text-sm bg-gray-50 p-2 rounded">{JSON.stringify(invocation.input, null, 2)}</pre>;

    case 'input-available':
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 my-2">
          <div className="flex items-center gap-2">
            <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
            <span className="text-blue-700 font-medium">Mapping website: {invocation.input.url}</span>
          </div>
        </div>
      );

    case 'output-available':
      if (invocation.output.state === 'error') {
        return (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 my-2">
            <div className="text-red-700 font-medium">Error</div>
            <div className="text-red-600 text-sm">{invocation.output.message}</div>
          </div>
        );
      }

      if (invocation.output.state === 'ready') {
        return (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-2">
            <div className="text-green-700 font-medium">✓ Website Mapped Successfully</div>
            <div className="text-green-600 text-sm mt-1">{invocation.output.message}</div>
            <div className="mt-3">
              <div className="text-sm font-medium text-gray-700 mb-2">Top 5 Pages Selected:</div>
              <ul className="space-y-1">
                {invocation.output.topPages.map((page: string, i: number) => (
                  <li key={i} className="text-sm text-gray-600 truncate">
                    {i + 1}. {page}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }

      return (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 my-2">
          <div className="text-blue-700 text-sm">{invocation.output.message}</div>
        </div>
      );

    case 'output-error':
      return (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 my-2">
          <div className="text-red-700 font-medium">Error</div>
          <div className="text-red-600 text-sm">{invocation.errorText}</div>
        </div>
      );
  }
}
