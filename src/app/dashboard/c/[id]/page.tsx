'use client';

import { useEffect, useRef, useState, use } from 'react';
import { useChat } from '@ai-sdk/react';
import { useVoice } from '@/hooks/use-voice';
import { Send, Mic, FileText, Brain, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card, CardContent } from '@/components/ui/card';

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [chatId, setChatId] = useState(unwrappedParams.id);

  // @ts-ignore: Next.js 16 / AI SDK mismatch in types
  const { messages, sendMessage, status } = useChat({
    api: '/api/chat',
    body: {
      chatId,
    },
    onResponse(response: Response) {
      if (chatId === 'new') {
        const customId = response.headers.get('x-conversation-id');
        if (customId) {
          window.history.replaceState({}, '', `/dashboard/c/${customId}`);
          setChatId(customId);
        }
      }
    }
  } as any);

  const scrollRef = useRef<HTMLDivElement>(null);
  const { isListening, transcript, interimTranscript, toggleListen, resetTranscript, stopListening, speak } = useVoice();
  const [baseInput, setBaseInput] = useState('');
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    if (isListening) {
      setBaseInput(messageInput);
    } else {
      resetTranscript();
    }
  }, [isListening, resetTranscript]);

  useEffect(() => {
    if (isListening) {
      const fullSpeech = (transcript + interimTranscript).trim();
      if (fullSpeech) {
        const prefix = (baseInput || '').trim() ? (baseInput || '').trim() + ' ' : '';
        setMessageInput(prefix + fullSpeech);
      }
    }
  }, [transcript, interimTranscript, isListening, baseInput]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isListening) stopListening();
    
    const isFetching = status === 'submitted' || status === 'streaming';
    if (!messageInput.trim() || isFetching) return;
    
    sendMessage(
      { role: 'user', parts: [{ type: 'text', text: messageInput.trim() }] },
      { body: { chatId } } // Explicitly pass the dynamic chatId in each request
    );
    setMessageInput('');
  };

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#020617] text-white">
      {/* Header */}
      <div className="h-14 border-b border-white/5 flex items-center px-4 bg-slate-900/50 backdrop-blur justify-between">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-2 text-slate-400 hover:text-white" />
          <div className="text-sm font-medium text-slate-300">
            Chat ID: {unwrappedParams.id === 'new' ? 'New Conversation' : unwrappedParams.id}
          </div>
        </div>
        <Button variant="ghost" size="sm" className="hidden lg:flex gap-2">
          <FileText className="w-4 h-4" /> Open Notes
        </Button>
      </div>

      {/* Chat Area */}
      <ScrollArea className="flex-1 p-4 sm:p-6" ref={scrollRef}>
        <div className="max-w-3xl mx-auto flex flex-col gap-6 pb-20">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 mt-20">
              <Brain className="w-16 h-16 text-indigo-500/20 mb-4" />
              <p className="text-lg">Lexi is ready to practice with you.</p>
              <p className="text-sm">Say something or type below.</p>
            </div>
          )}

          {messages.map((m: any) => (
            <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div 
                className={`px-4 py-3 rounded-2xl max-w-[85%] ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-sm' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-sm border border-white/5'
                }`}
              >
                {/* Parse Markdown string for grammar corrections */}
                {(() => {
                  const messageText = typeof m.content === 'string' 
                    ? m.content 
                    : (m.parts || [])
                        .filter((p: any) => p.type === 'text')
                        .map((p: any) => p.text)
                        .join('');
                  const parts = messageText.split('---GRAMMAR---');
                  const replyText = parts[0]?.trim() || '';
                  const grammarTip = parts[1]?.trim();

                  return (
                    <div className="flex flex-col gap-2">
                       <div className="flex items-start justify-between gap-4">
                        <p className="whitespace-pre-wrap">{replyText}</p>
                        {m.role !== 'user' && (
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="shrink-0 h-6 w-6 text-slate-400 hover:text-white"
                            onClick={() => speak(replyText)}
                            title="Listen"
                          >
                            <Volume2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      {grammarTip && (
                        <div className="mt-2 pt-3 border-t border-emerald-500/20 text-emerald-300 text-sm flex flex-col gap-1 bg-emerald-500/10 p-3 rounded-lg">
                          <span className="font-semibold text-xs tracking-wider uppercase text-emerald-500">Grammar Tip</span>
                          <span className="font-medium whitespace-pre-wrap">{grammarTip}</span>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          ))}
          {(status === 'submitted' || status === 'streaming') && (
            <div className="flex items-center gap-2 text-slate-500">
              <div className="w-2 h-2 rounded-full bg-slate-600 animate-bounce"></div>
              <div className="w-2 h-2 rounded-full bg-slate-600 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 rounded-full bg-slate-600 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-slate-900/50 backdrop-blur border-t border-white/5">
        <form 
          onSubmit={handleSubmit} 
          className="max-w-3xl mx-auto flex items-end gap-2 bg-[#0f172a] rounded-xl border border-white/10 p-2 shadow-lg focus-within:border-indigo-500/50 transition-colors"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleListen}
            className={`flex-shrink-0 w-10 h-10 rounded-lg ${isListening ? 'text-rose-500 bg-rose-500/10 animate-pulse' : 'text-slate-400 hover:text-white'}`}
          >
            <Mic className="w-5 h-5" />
          </Button>

          <Input
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder={isListening ? "Listening..." : "Message Lexi..."}
            className="flex-1 bg-transparent border-0 focus-visible:ring-0 px-2 shadow-none text-base"
          />

          <Button 
            type="submit" 
            size="icon" 
            disabled={!(messageInput || '').trim() || status === 'streaming' || status === 'submitted'}
            className="flex-shrink-0 w-10 h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:bg-slate-800"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-center text-xs text-slate-500 mt-3 hidden sm:block">
          Lexi uses advanced AI. Lexi can make mistakes. Check important information.
        </p>
      </div>
    </div>
  );
}
