import React from 'react';
import Message from './Message';

const ChatMessages = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      {messages.map((message, index) => (
        <Message key={index} text={message.text} isUser={message.isUser} />
      ))}
    </div>
  );
};

export default ChatMessages;