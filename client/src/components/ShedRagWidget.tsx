import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X, Send, Square, ThumbsUp, ThumbsDown, Copy, Check } from 'lucide-react';
import { queryRAG, type RagSource } from '../services/ragService';

interface ShedRagWidgetProps {
  onOpenHelpdesk: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  sources?: RagSource[];
  timestamp: string;
}

const STORAGE_KEY = 'shed_chatbot_v4';

const formatTime = () =>
  new Date()
    .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })
    .replace(/\s+/g, '')
    .toLowerCase();

function renderInlineBold(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#121820]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function BotProse({
  text,
  sources,
  onNavigate
}: {
  text: string;
  sources?: RagSource[];
  onNavigate: () => void;
}) {
  return (
    <div className="space-y-2.5 text-[13.5px] leading-[1.6] text-[#1F2937]">
      {text.split('\n').map((raw, idx) => {
        const line = raw.trim();
        if (!line) return null;
        return <p key={idx}>{renderInlineBold(line)}</p>;
      })}

      {sources && sources.length > 0 && (
        <p className="pt-0.5 text-[13.5px] leading-[1.6] text-[#1F2937]">
          For more details, you can visit our{' '}
          {sources.map((src, i) => (
            <React.Fragment key={`${src.ref}-${i}`}>
              {i > 0 && (i === sources.length - 1 ? ' or ' : ', ')}
              <Link
                to={String(src.ref)}
                onClick={onNavigate}
                className="underline underline-offset-2 text-[#0050A0] hover:text-[#003B78] font-medium"
              >
                {src.name.toLowerCase()}
              </Link>
            </React.Fragment>
          ))}
          .
        </p>
      )}
    </div>
  );
}

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: 'Welcome to **The ShED Forum**. How can I help you today? Ask me about our coaching programs, university units, admissions, or how to get involved.',
  sources: [],
  timestamp: formatTime()
};

export const ShedRagWidget: React.FC<ShedRagWidgetProps> = ({ onOpenHelpdesk }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [WELCOME_MSG];
  });

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // ignore
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 140);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleStop = () => {
    cancelledRef.current = true;
    setIsLoading(false);
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const query = inputVal.trim();
    if (!query || isLoading) return;

    cancelledRef.current = false;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: query, timestamp: formatTime() }
    ]);
    setInputVal('');
    setIsLoading(true);

    const chatHistory = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      }));

    const start = Date.now();
    try {
      const res = await queryRAG(query, { chatHistory });

      // Ensure a brief, natural typing pause so instant replies don't flash abruptly
      const elapsed = Date.now() - start;
      const minDelay = 950;
      if (elapsed < minDelay) {
        await new Promise((resolve) => setTimeout(resolve, minDelay - elapsed));
      }

      if (cancelledRef.current) return;

      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: res.answer,
          sources: res.sources,
          timestamp: formatTime()
        }
      ]);
    } catch {
      if (cancelledRef.current) return;
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'bot',
          text: "I'm having trouble answering right now. Please try rephrasing your question or reach out via our Helpdesk.",
          timestamp: formatTime()
        }
      ]);
    } finally {
      if (!cancelledRef.current) setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleFeedback = (id: string, value: 'up' | 'down') => {
    setFeedback((prev) => ({ ...prev, [id]: prev[id] === value ? undefined! : value }));
  };

  return (
    <>
      {/* Floating Launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ShED Chatbot"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 bg-[#0050A0] hover:bg-[#003B78] text-white pl-4 pr-5 py-3 rounded-full shadow-[0_8px_24px_rgba(0,80,160,0.32)] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline text-[13px] font-semibold">Ask ShED</span>
        </button>
      )}

      {/* Pratham-Style Soft-Tinted Chatbot Window (ShED Logo Palette) */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="ShED Chatbot"
          className="fixed inset-x-3 bottom-3 h-[78svh] sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[375px] sm:h-[580px] sm:max-h-[84svh] z-[95] bg-[#F2F6FB] border border-[#D6DCE3] rounded-[10px] shadow-[0_18px_46px_rgba(18,24,32,0.18)] flex flex-col overflow-hidden"
        >
          {/* Centered Logo Header */}
          <header className="relative px-4 py-3 bg-[#F2F6FB] flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="The ShED Forum" className="h-9 w-auto object-contain" />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#1F2937] hover:text-[#0050A0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </header>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-2 space-y-5">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              if (isUser) {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[82%] bg-[#0050A0] text-white px-4 py-2.5 rounded-[8px] text-[13.5px] leading-[1.5] shadow-xs">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="space-y-1.5">
                  {/* Meta Header Row Above Bot Bubble (Matches Pratham Screenshot) */}
                  <div className="flex items-center justify-between gap-2 px-0.5 text-[12px] text-[#4E5A68]">
                    <span className="font-medium text-[#1F2937]">ShED Chatbot</span>
                    <div className="flex items-center gap-2">
                      {msg.id !== 'welcome' && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleFeedback(msg.id, 'up')}
                            aria-label="Helpful"
                            className={`hover:text-[#0050A0] transition-colors cursor-pointer ${
                              feedback[msg.id] === 'up' ? 'text-[#008830]' : ''
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(msg.id, 'down')}
                            aria-label="Not helpful"
                            className={`hover:text-[#D90416] transition-colors cursor-pointer ${
                              feedback[msg.id] === 'down' ? 'text-[#D90416]' : ''
                            }`}
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.id, msg.text)}
                            aria-label="Copy answer"
                            className="hover:text-[#0050A0] transition-colors cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-[#008830]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </>
                      )}
                      <span className="tabular-nums text-[11.5px] text-[#6B7785]">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>

                  {/* Crisp White Answer Card */}
                  <div className="bg-white border border-[#E4E9F0] rounded-[8px] px-4 py-3.5 shadow-[0_1px_3px_rgba(18,24,32,0.04)] max-w-[94%]">
                    <BotProse
                      text={msg.text}
                      sources={msg.sources}
                      onNavigate={() => setIsOpen(false)}
                    />
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator Bubble (Matches Pratham Screenshot) */}
            {isLoading && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-0.5 text-[12px] text-[#4E5A68]">
                  <span className="font-medium text-[#1F2937]">ShED Chatbot</span>
                  <span className="tabular-nums text-[11.5px] text-[#6B7785]">{formatTime()}</span>
                </div>
                <div className="bg-white border border-[#E4E9F0] rounded-[8px] px-4 py-3.5 shadow-[0_1px_3px_rgba(18,24,32,0.04)] w-full max-w-[94%]">
                  <div className="flex items-center gap-1.5" aria-label="Typing">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0050A0] animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0050A0] animate-pulse [animation-delay:200ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0050A0] animate-pulse [animation-delay:400ms]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Bottom Composer */}
          <footer className="px-3.5 pt-2.5 pb-2 bg-[#F2F6FB] shrink-0 space-y-1.5">
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 bg-white border border-[#C5CED8] focus-within:border-[#0050A0] focus-within:ring-2 focus-within:ring-[#0050A0]/15 rounded-[6px] pl-3.5 pr-2 py-2 transition-all"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask me anything"
                className="flex-1 bg-transparent text-[13.5px] text-[#121820] placeholder:text-[#84909E] outline-none min-w-0"
              />
              {isLoading ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop generating"
                  className="w-7 h-7 rounded-full border border-[#121820] text-[#121820] flex items-center justify-center shrink-0 hover:bg-[#F4F6F9] cursor-pointer"
                >
                  <Square className="w-3 h-3 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  aria-label="Send message"
                  className="p-1.5 text-[#6B7785] hover:text-[#0050A0] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </form>

            <div className="flex items-center justify-center gap-2 text-[10.5px] text-[#4E5A68]">
              <span>
                Built for <strong className="text-[#121820]">The ShED Forum</strong>
              </span>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenHelpdesk();
                }}
                className="text-[#0050A0] font-semibold hover:underline cursor-pointer"
              >
                Helpdesk
              </button>
            </div>
          </footer>
        </section>
      )}
    </>
  );
};
