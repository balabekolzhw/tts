import React from 'react';
import { MessageSquare } from 'lucide-react';

const SidebarContent = ({ onNewChat }) => {
  return (
    <div className="flex-1 overflow-y-auto">
      <button
        onClick={onNewChat}
        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
      >
        <MessageSquare className="w-5 h-5" />
        <span>Новый чат</span>
      </button>
    </div>
  );
};

export default SidebarContent;