'use client';

import { useChat } from '@ai-sdk/react';
import ChatInput from '@/component/chat-input';
import type { WebsiteCopyAgentUIMessage } from '@/agent/website-copy-agent';
import FirecrawlMapView from '@/component/tool/firecrawl-map-view';
import ScrapePageView from '@/component/tool/scrape-page-view';
import ConvertToBootstrapView from '@/component/tool/convert-to-bootstrap-view';
import ZipFilesView from '@/component/tool/zip-files-view';

export default function Chat() {
  const { status, sendMessage, messages } = useChat<WebsiteCopyAgentUIMessage>();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Website Copy Agent</h1>
          <p className="text-lg text-gray-600">
            Clone any website design into Bootstrap-styled HTML pages
          </p>
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>How it works:</strong> Enter a website URL, and the agent will:
            </p>
            <ol className="mt-2 text-sm text-blue-700 list-decimal list-inside space-y-1">
              <li>Map the website and identify the top 5 most important pages</li>
              <li>Scrape content from each page using Firecrawl</li>
              <li>Convert the content to Bootstrap 5 styled HTML</li>
              <li>Package everything into a downloadable ZIP file</li>
            </ol>
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-4 mb-4">
          {messages?.map(message => (
            <div
              key={message.id}
              className={`rounded-lg p-4 ${
                message.role === 'user'
                  ? 'bg-white border border-gray-200 ml-8'
                  : 'bg-gray-50 border border-gray-100 mr-8'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-gray-700">
                  {message.role === 'user' ? '🧑 You' : '🤖 Agent'}
                </span>
              </div>
              <div className="space-y-2">
                {message.parts.map((part, index) => {
                  switch (part.type) {
                    case 'text':
                      return (
                        <div key={index} className="text-gray-800 whitespace-pre-wrap">
                          {part.text}
                        </div>
                      );

                    case 'step-start':
                      return index > 0 ? (
                        <div key={index} className="my-4">
                          <hr className="border-gray-200" />
                        </div>
                      ) : null;

                    case 'tool-firecrawl_map':
                      return <FirecrawlMapView key={index} invocation={part} />;

                    case 'tool-scrape_page':
                      return <ScrapePageView key={index} invocation={part} />;

                    case 'tool-convert_to_bootstrap':
                      return <ConvertToBootstrapView key={index} invocation={part} />;

                    case 'tool-zip_files':
                      return <ZipFilesView key={index} invocation={part} />;

                    default:
                      return null;
                  }
                })}
              </div>
            </div>
          ))}

          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🌐</div>
              <p className="text-gray-600">
                Enter a website URL below to get started
              </p>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="sticky bottom-4">
          <ChatInput status={status} onSubmit={text => sendMessage({ text })} />
        </div>
      </div>
    </div>
  );
}
