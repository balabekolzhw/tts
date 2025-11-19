import React, { useState } from 'react';
import { Menu, MessageSquare } from 'lucide-react';
import Sidebar from '../Sidebar/Sidebar';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import UploadModal from '../Modals/UploadModal';
import EmptyState from './EmptyState';

const ChatScreen = ({ onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setInputValue('');

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: 'Привет! Я ваш личный ассистент по всем вопросам. Чем могу помочь?', 
        isUser: false 
      }]);
    }, 500);
  };

  const handleNewChat = () => {
    setMessages([]);
    setSidebarOpen(false);
  };

  const handleFileSelect = (file) => {
    setMessages(prev => [...prev, { 
      text: `Файл "${file.name}" загружен`, 
      isUser: true 
    }]);
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        onLogout={onLogout}
        onSettings={() => console.log('Settings')}
      />

      <div className="flex-1 flex flex-col">
        <div className="border-b border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button 
              onClick={handleNewChat}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <MessageSquare className="w-6 h-6" />
            </button>
          </div>
        </div>

        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <ChatMessages messages={messages} />
        )}

        <ChatInput
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSendMessage}
          onUploadClick={() => setUploadModalOpen(true)}
        />
      </div>

      <UploadModal 
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onFileSelect={handleFileSelect}
      />
    </div>
  );
};

export default ChatScreen;