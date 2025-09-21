import React from 'react';

const MessageBubble = ({ role = 'user', text, attachments }) => {
  const isUser = role === 'user';
  return (
    <div className={`w-full flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex items-end space-x-2 max-w-[80%] ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
          isUser ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
        }`}>
          {isUser ? 'U' : 'AI'}
        </div>
        
        {/* Message */}
        <div
          className={`${
            isUser 
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' 
              : 'bg-white text-gray-800 border border-gray-200'
          } rounded-2xl px-4 py-3 shadow-sm`}
        >
          {text ? <p className="whitespace-pre-wrap text-sm leading-relaxed">{text}</p> : null}
          {attachments?.length ? (
            <div className="mt-2 space-y-1">
              {attachments.map((a, idx) => (
                <div key={idx} className={`text-xs px-2 py-1 rounded ${
                  isUser ? 'bg-blue-400/30' : 'bg-gray-100'
                }`}>
                  📎 {a.name || 'Attachment'}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;


