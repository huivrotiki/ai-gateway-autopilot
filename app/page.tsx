'use client';

import { useChat } from 'ai/react';
import { useState } from 'react';

export default function ChatPage() {
  const [mode, setMode] = useState<string>('auto');
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({
      api: '/api/chat',
      body: { mode }
    });

  return (
    <main className="mx-auto max-w-2xl p-4 flex flex-col gap-4">
      <h1 className="text-xl font-semibold">AI Chat</h1>

      {/* Опциональный выбор режима — модели скрыты */}
      <div className="flex gap-2 text-sm">
        {(['auto', 'fast', 'smart', 'deep'] as const).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1 rounded-full border ${
              mode === m ? 'bg-black text-white' : 'hover:bg-gray-100'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* История сообщений */}
      <div className="flex flex-col gap-2 min-h-[300px]">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`p-3 rounded-lg max-w-[85%] ${
              msg.role === 'user'
                ? 'self-end bg-black text-white'
                : 'self-start bg-gray-100'
            }`}
          >
            {msg.parts
              ? msg.parts
                  .filter((p: any) => p.type === 'text')
                  .map((p: any) => p.text)
                  .join('')
              : ''}
          </div>
        ))}
      </div>

      {/* Форма ввода */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Напишите сообщение…"
          className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-black text-white rounded-lg disabled:opacity-50"
        >
          {isLoading ? '…' : 'Отправить'}
        </button>
      </form>
    </main>
  );
}
