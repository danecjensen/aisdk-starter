import type { ConvertToBootstrapUIToolInvocation } from '@/tool/convert-to-bootstrap-tool';

export default function ConvertToBootstrapView({
  invocation,
}: {
  invocation: ConvertToBootstrapUIToolInvocation;
}) {
  switch (invocation.state) {
    case 'input-available':
      return (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 my-2">
          <div className="flex items-center gap-2">
            <div className="animate-spin h-3 w-3 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
            <span className="text-indigo-700 text-sm">
              Converting page {invocation.input.pageIndex + 1} to Bootstrap...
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
            <div className="text-green-700 text-sm">
              ✓ Generated {invocation.output.filename}
            </div>
          </div>
        );
      }

      return (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 my-2">
          <div className="text-indigo-700 text-sm">{invocation.output.message}</div>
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
