import React, { useEffect, useRef, useState } from 'react';
import MessageBubble from './MessageBubble.jsx';
import FileUpload from './FileUpload.jsx';
import { mockSendChatMessage } from '../service/api.js';

const ChatInterface = ({ service }) => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: `Welcome to ${service} assistant. How can I help you today?` }
  ]);
  const [input, setInput] = useState('');
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed && uploadingFiles.length === 0) return;
    
    const newMsg = { id: Date.now(), role: 'user', text: trimmed, attachments: uploadingFiles };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setUploadingFiles([]);

    // Show typing indicator
    const typingMsg = { id: Date.now() + 1, role: 'assistant', text: 'AI is thinking...', isTyping: true };
    setMessages((prev) => [...prev, typingMsg]);

    try {
      // Get session from localStorage
      const auth = JSON.parse(localStorage.getItem('auth') || '{}');
      const sessionId = auth.sessionId;

      if (!sessionId) {
        throw new Error('Please login first');
      }

      // Call AI API
      const response = await mockSendChatMessage(sessionId, service, trimmed, uploadingFiles);
      
      // Remove typing indicator and add AI response
      setMessages((prev) => {
        const withoutTyping = prev.filter(msg => !msg.isTyping);
        return [
          ...withoutTyping,
          { 
            id: Date.now() + 2, 
            role: 'assistant', 
            text: response.messages?.[0]?.text || 'I understand your request. Let me help you with that.',
            isAI: true
          }
        ];
      });
    } catch (error) {
      console.error('Chat error:', error);
      // Remove typing indicator and show error
      setMessages((prev) => {
        const withoutTyping = prev.filter(msg => !msg.isTyping);
        return [
          ...withoutTyping,
          { 
            id: Date.now() + 2, 
            role: 'assistant', 
            text: 'I apologize, but I encountered an error. Please try again or contact support.',
            isError: true
          }
        ];
      });
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold">{service?.charAt(0)?.toUpperCase()}</span>
          </div>
          <div>
            <h2 className="font-bold text-lg">{service?.toUpperCase()} Assistant</h2>
            <p className="text-blue-100 text-sm">AI-powered government service</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
        {messages.map((m) => (
          <MessageBubble key={m.id} role={m.role} text={m.text} attachments={m.attachments} />
        ))}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        {uploadingFiles.length ? (
          <div className="mb-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700 font-medium">
                {uploadingFiles.length} file(s) attached
              </span>
              <button 
                onClick={() => setUploadingFiles([])}
                className="text-blue-500 hover:text-blue-700 text-sm"
              >
                Clear
              </button>
            </div>
          </div>
        ) : null}
        
        <div className="flex items-end space-x-3">
          <FileUpload onFiles={setUploadingFiles} />
          <div className="flex-1 relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="w-full border border-gray-300 rounded-2xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!input.trim() && uploadingFiles.length === 0}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;

