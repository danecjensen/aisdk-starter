import { useState } from 'react';

export default function ChatInput({
  status,
  onSubmit,
  stop,
}: {
  status: string;
  onSubmit: (text: string) => void;
  stop?: () => void;
}) {
  const [text, setText] = useState('');

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (text.trim() === '') return;
        onSubmit(text);
        setText('');
      }}
      className="mt-4"
    >
      <div className="flex gap-2">
        <input
          className="flex-1 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter a website URL to copy (e.g., https://example.com)"
          disabled={status !== 'ready'}
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button
          type="submit"
          disabled={status !== 'ready' || text.trim() === ''}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Copy Website
        </button>
      </div>
      {stop && (status === 'streaming' || status === 'submitted') && (
        <button
          className="mt-2 w-full p-2 border border-red-300 bg-red-50 text-red-700 rounded-lg hover:bg-red-100"
          type="button"
          onClick={stop}
        >
          Stop
        </button>
      )}
    </form>
  );
}
