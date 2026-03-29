import { createGoogleGenerativeAI } from '@ai-sdk/google';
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

  const { messages, chatId, id } = await req.json(); // chatId is the conversation ID or 'new'
  const userId = session.user.id;

  // Normalize SDK v6 `parts` into `content` for the backend logic
  const normalizedMessages = messages.map((m: any) => ({
    ...m,
    content: typeof m.content === 'string' 
      ? m.content 
      : (m.parts ? m.parts.filter((p: any) => p.type === 'text').map((p: any) => p.text).join('') : '')
  }));

  const latestMessage = normalizedMessages[normalizedMessages.length - 1];
  let conversationId = chatId || id;

  try {
    // 1. Create conversation if 'new'
    if (conversationId === 'new') {
      const title = latestMessage.content.length > 30 
        ? latestMessage.content.substring(0, 30) + '...' 
        : latestMessage.content;
        
      const [newConv] = await db.insert(conversations).values({
        userId,
        title,
      }).returning({ id: conversations.id });
      
      conversationId = newConv.id;
    }

    // 2. Save User Message
    await db.insert(messagesTable).values({
      conversationId: conversationId,
      content: latestMessage.content,
      role: 'user',
    });
  } catch (error) {
    console.error("Database persistence error:", error);
    // Even if tracking fails, proceed to chat to maintain UX
  }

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

  const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: normalizedMessages,
    async onFinish({ text }) {
      try {
        await db.insert(messagesTable).values({
          conversationId: conversationId,
          content: text,
          role: 'assistant',
        });
      } catch (e) {
        console.error('Failed saving AI message:', e);
      }
    },
  });

  // Use the native UI message stream protocol so @ai-sdk/react parses the chunks
  return result.toUIMessageStreamResponse({
    headers: {
      'x-conversation-id': conversationId,
    }
  });
}
