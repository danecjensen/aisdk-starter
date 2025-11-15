import { websiteCopyAgent } from '@/agent/website-copy-agent';
import { createAgentUIStreamResponse } from 'ai';

export async function POST(request: Request) {
  const { messages } = await request.json();

  return createAgentUIStreamResponse({
    agent: websiteCopyAgent,
    messages,
  });
}
