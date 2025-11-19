import React from 'react';
import { Settings, LogOut } from 'lucide-react';

const UserMenu = ({ onSettings, onLogout }) => {
  return (
    <div className="absolute bottom-full left-4 right-4 mb-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg overflow-hidden">
      <button
        onClick={onSettings}
        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
      >
        <Settings className="w-5 h-5" />
        <span>Настройки</span>
      </button>
      <button
        onClick={onLogout}
        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left border-t border-gray-100"
      >
        <LogOut className="w-5 h-5" />
        <span>Выйти</span>
      </button>
    </div>
  );
};

export default UserMenu;