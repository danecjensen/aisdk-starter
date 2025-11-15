import type { ZipFilesUIToolInvocation } from '@/tool/zip-files-tool';

export default function ZipFilesView({
  invocation,
}: {
  invocation: ZipFilesUIToolInvocation;
}) {
  switch (invocation.state) {
    case 'input-available':
      return (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 my-2">
          <div className="flex items-center gap-2">
            <div className="animate-spin h-4 w-4 border-2 border-amber-600 border-t-transparent rounded-full"></div>
            <span className="text-amber-700 font-medium">Creating zip archive...</span>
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
        const downloadZip = () => {
          const link = document.createElement('a');
          link.href = `data:application/zip;base64,${invocation.output.zipContent}`;
          link.download = 'website-copy.zip';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        };

        return (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-2">
            <div className="text-green-700 font-medium mb-2">✓ Website Copy Complete!</div>
            <div className="text-green-600 text-sm mb-3">{invocation.output.message}</div>
            <button
              onClick={downloadZip}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
            >
              📥 Download ZIP File
            </button>
          </div>
        );
      }

      return (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 my-2">
          <div className="text-amber-700 text-sm">{invocation.output.message}</div>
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
