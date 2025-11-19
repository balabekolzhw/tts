import React from 'react';
import { X } from 'lucide-react';

const SidebarHeader = ({ onClose }) => {
  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-900 flex items-center justify-center">
            <div className="text-white text-xs">≡</div>
          </div>
          <span className="font-semibold">TTC Assistant</span>
        </div>
        <button onClick={onClose} className="md:hidden">
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SidebarHeader;
