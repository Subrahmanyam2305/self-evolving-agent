import React, { useState } from 'react';
import { ChatBubbleLeftRightIcon, ArrowUpIcon } from '@heroicons/react/24/outline';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hello! I\'m your self-evolving agent. How can I help you today?',
      sender: 'agent',
      timestamp: new Date()
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      // Add user message
      const newUserMessage = {
        id: messages.length + 1,
        text: message,
        sender: 'user' as const,
        timestamp: new Date()
      };
      
      setMessages([...messages, newUserMessage]);
      setMessage('');
      
      // Simulate agent response
      setTimeout(() => {
        const agentResponse = {
          id: messages.length + 2,
          text: "I'm continuously learning and evolving. Is there any specific data you'd like to provide to help me improve?",
          sender: 'agent' as const,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentResponse]);
      }, 1000);
    }
  };

  return (
    <>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-colors z-50"
          aria-label="Open chat"
        >
          <ChatBubbleLeftRightIcon className="h-5 w-5" />
        </button>
      ) : (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-gray-800 rounded-lg flex flex-col shadow-xl border border-gray-700 z-50">
          {/* Header */}
          <div className="flex justify-between items-center p-3 border-b border-gray-700">
            <div className="flex items-center">
              <div className="h-6 w-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-medium">
                AI
              </div>
              <span className="ml-2 font-medium text-sm">Agent Chat</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white bg-gray-700 rounded-full p-1"
              aria-label="Close chat"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'agent' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                    msg.sender === 'agent'
                      ? 'bg-gray-700 text-white'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className="text-xs mt-1 text-gray-400">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 pt-2 border-t border-gray-700">
            <div className="flex items-center">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-gray-700 border border-gray-600 rounded-l py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white text-sm"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-r px-3 py-2 hover:bg-blue-700 transition-colors"
              >
                <ArrowUpIcon className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
