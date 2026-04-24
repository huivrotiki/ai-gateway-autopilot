'use client';

import { useChat } from 'ai/react';
import { useState, useRef, useEffect } from 'react';

const MODES = [
  { id: 'auto',  label: 'Auto',  emoji: '✨', desc: 'Gateway decides' },
  { id: 'fast',  label: 'Fast',  emoji: '⚡', desc: 'Lowest TTFT' },
  { id: 'smart', label: 'Smart', emoji: '🧠', desc: 'Best balance' },
  { id: 'deep',  label: 'Deep',  emoji: '🔬', desc: 'Max quality' },
] as const;

type ModeId = typeof MODES[number]['id'];

export default function ChatPage() {
  const [mode, setMode] = useState<ModeId>('auto');
  const bottomRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: { mode },
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const activeMode = MODES.find(m => m.id === mode)!;

  return (
    <div className="flex flex-col h-full max-h-screen">
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-sm font-bold">
            AI
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-none">AI Autopilot</p>
            <p className="text-white/40 text-xs mt-0.5">Vercel AI Gateway</p>
          </div>
        </div>

        {/* Mode pills */}
        <div className="flex gap-1.5">
          {MODES.map(m => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              title={m.desc}
              className={`
                px-3 py-1 rounded-full text-xs font-medium transition-all duration-200
                ${
                  mode === m.id
                    ? 'bg-white/20 text-white ring-1 ring-white/30 shadow-lg shadow-white/5'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/10'
                }
              `}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </header>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4 scroll-smooth">
        {messages.length === 0 && (
          <div className="m-auto text-center">
            <p className="text-5xl mb-4">✨</p>
            <p className="text-white/60 text-sm">
              Autopilot active — {activeMode.desc}
            </p>
            <p className="text-white/30 text-xs mt-1">
              Models &amp; providers are chosen automatically
            </p>
          </div>
        )}

        {messages.map((msg, i) => {
          const isUser = msg.role === 'user';
          const text = msg.parts
            ? (msg.parts as any[])
                .filter(p => p.type === 'text')
                .map(p => p.text)
                .join('')
            : (msg as any).content ?? '';

          return (
            <div
              key={msg.id}
              className={`msg-enter flex gap-3 ${
                isUser ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`
                  w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs
                  ${
                    isUser
                      ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white'
                      : 'bg-white/10 text-white/60 ring-1 ring-white/10'
                  }
                `}
              >
                {isUser ? 'Y' : 'AI'}
              </div>

              {/* Bubble */}
              <div
                className={`
                  max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed
                  ${
                    isUser
                      ? 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white rounded-tr-sm'
                      : 'bg-white/8 backdrop-blur-sm text-white/90 ring-1 ring-white/10 rounded-tl-sm'
                  }
                `}
              >
                {text}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isLoading && (
          <div className="msg-enter flex gap-3">
            <div className="w-7 h-7 rounded-full bg-white/10 ring-1 ring-white/10 flex items-center justify-center text-xs text-white/60">
              AI
            </div>
            <div className="bg-white/8 backdrop-blur-sm ring-1 ring-white/10 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center">
              <span className="dot w-1.5 h-1.5 rounded-full bg-white/50 block" />
              <span className="dot w-1.5 h-1.5 rounded-full bg-white/50 block" />
              <span className="dot w-1.5 h-1.5 rounded-full bg-white/50 block" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input bar ── */}
      <div className="px-4 pb-6 pt-2">
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 items-end bg-white/8 backdrop-blur-sm ring-1 ring-white/15 rounded-2xl px-4 py-3"
        >
          <textarea
            value={input}
            onChange={handleInputChange as any}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as any);
              }
            }}
            placeholder="Message…"
            rows={1}
            className="
              flex-1 bg-transparent text-white/90 placeholder-white/30 text-sm
              resize-none outline-none leading-relaxed max-h-32 overflow-y-auto
            "
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="
              w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center
              bg-gradient-to-br from-violet-500 to-fuchsia-500
              disabled:opacity-30 disabled:cursor-not-allowed
              hover:scale-105 active:scale-95 transition-transform
            "
          >
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </form>
        <p className="text-center text-white/20 text-xs mt-2">
          {activeMode.emoji} {activeMode.label} mode · providers chosen automatically
        </p>
      </div>
    </div>
  );
}
