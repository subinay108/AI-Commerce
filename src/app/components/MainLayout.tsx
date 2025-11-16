'use client';

import { useEffect, useRef, useState } from 'react';
import { useChatStore } from '../store/chat';
import { useProductStore } from '../store/product';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { SearchParams } from '@/lib/ai';
import { Clipboard, Check } from 'lucide-react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { messages, inputValue, addMessage, setInputValue } = useChatStore();
  const { setProducts, setSearchQuery } = useProductStore();
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (inputValue.trim() === '') return;

    const userMessage = inputValue;
    addMessage({ sender: 'user', content: userMessage });
    setInputValue('');

    // Get search params from AI
    const aiResponse = await fetch('/api/ai-search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: userMessage }),
    });

    if (aiResponse.ok) {
      const { queryType, generalAnswer, searchParams } = await aiResponse.json();

      if (queryType.toLowerCase().includes('general question')) {
        addMessage({ sender: 'ai', content: generalAnswer });
      } else {
        addMessage({ sender: 'ai', content: `Searching for products with parameters: ${JSON.stringify(searchParams)}` });

        // Fetch products with search params
        const productResponse = await fetch(`/api/products?${new URLSearchParams(searchParams as any)}`);
        if (productResponse.ok) {
          const { products } = await productResponse.json();
          setProducts(products);
          setSearchQuery(''); // Clear search query
        } else {
          addMessage({ sender: 'ai', content: 'Sorry, I could not find any products matching your criteria.' });
        }
      }
    } else {
      addMessage({ sender: 'ai', content: 'Sorry, I am having trouble understanding your request.' });
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageIndex(index);
    setTimeout(() => {
      setCopiedMessageIndex(null);
    }, 2000);
  };

  return (
    <div className="flex h-[calc(100vh-80px)]">
      {/* Chat Interface */}
      <div className="w-1/3 bg-gray-100 p-4 flex flex-col">
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`mb-4 flex items-end ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`relative group p-3 rounded-lg max-w-full ${
                  message.sender === 'user'
                    ? 'bg-white self-end'
                    : 'bg-blue-500 text-white self-start'
                }`}
              >
                <p className="wrap-break-word max-w-[full]">{message.content}</p>
                <button
                  onClick={() => handleCopy(message.content, index)}
                  className="absolute top-1 right-1 p-1 rounded-md bg-gray-300 bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {copiedMessageIndex === index ? (
                    <Check size={16} className="text-green-500" />
                  ) : (
                    <Clipboard size={16} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex">
          <Input
            type="text"
            placeholder="Type your message..."
            className="flex-1 mr-2"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <Button onClick={handleSendMessage}>Send</Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-4 overflow-y-auto">{children}</div>
    </div>
  );
}
