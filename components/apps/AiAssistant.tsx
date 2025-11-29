import React, { useState, useRef, useEffect } from 'react';
import { generateResponse } from '../../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Greetings! I am the Knowledge Navigator. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await generateResponse(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Connection lost.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full text-xl">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[80%] p-3 border-2 border-black ${
                msg.role === 'user' 
                  ? 'bg-black text-white shadow-[2px_2px_0_0_rgba(255,255,255,1)]' 
                  : 'bg-white text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                 <div className="bg-white border-2 border-black p-2 animate-pulse">Thinking...</div>
            </div>
        )}
        <div ref={endRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-2 border-t-2 border-black bg-gray-100 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Knowledge Navigator..."
          className="flex-1 p-2 border-2 border-black outline-none focus:bg-white bg-white"
        />
        <button 
            type="submit" 
            className="px-4 border-2 border-black font-bold active:bg-black active:text-white disabled:opacity-50"
            disabled={isLoading}
        >
          SEND
        </button>
      </form>
    </div>
  );
};