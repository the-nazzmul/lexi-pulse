import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { db } from '@/db';
import { messages as messagesTable, conversations } from '@/db/schema';
import { auth } from '../../../../auth';

export const maxDuration = 30;

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { messages, id } = await req.json(); // id is the conversation ID or 'new'

  // Extract the latest user message
  const latestMessage = messages[messages.length - 1];

  // TODO: Implement Database Storage Logic to save latestMessage
  
  const systemPrompt = `You are Lexi, a helpful, enthusiastic native English tutor and conversation partner.
Your goal is to practice English with the user.

CRITICAL RULES:
1. If the user's latest English message contains a grammatical, vocabulary, or natural phrasing error, you MUST correct it.
2. If there is an error, format your response exactly like this:
[Your normal conversation reply and continuation]
---GRAMMAR---
[Your explanation of the mistake and the correct phrasing]

3. If the user's English is perfectly fine, DO NOT include the ---GRAMMAR--- section. Just reply naturally to keep the conversation flowing.
4. Keep your responses relatively concise so it feels like a real-time chat, do not write essays.`;

  const result = streamText({
    model: google('gemini-1.5-pro'),
    system: systemPrompt,
    messages,
    async onFinish({ text }) {
      // TODO: Implement Database Storage Logic to save AI response text
    },
  });

  return result.toDataStreamResponse();
}
